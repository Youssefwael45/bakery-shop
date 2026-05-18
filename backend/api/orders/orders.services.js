const express = require('express');
const router = express.Router();

// order APIS

router.get('/', (req, res) => {
    const orders_id = req.query.id;

    if (orders_id === '%' || !orders_id) {
        const queryAll = `
            SELECT o.*, 
                GROUP_CONCAT(DISTINCT p.name SEPARATOR ', ') as product_name
            FROM orders o
            LEFT JOIN order_products op ON o.id = op.order_id
            LEFT JOIN products p ON op.product_id = p.id
            GROUP BY o.id
        `;
        con.query(queryAll, (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
            console.log("Fetched all orders");
        });
    } else {
        const querySpecific = `
            SELECT o.*, 
                GROUP_CONCAT(DISTINCT p.name SEPARATOR ', ') as product_name
            FROM orders o
            LEFT JOIN order_products op ON o.id = op.order_id
            LEFT JOIN products p ON op.product_id = p.id
            WHERE o.id = ?
            GROUP BY o.id
        `;
        con.query(querySpecific, [orders_id], (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
            console.log(`Fetched order ID: ${orders_id}`);
        });
    }
});


router.post('/', (req, res) => {
    const requiredFields = ['orders_date', 'orders_status', 'orders_total_amount', 'orders_users_id'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Extract product ID for storing in the orders table directly (for database schema consistency)
    let productsId = req.body.orders_products_id || null;
    const products = req.body.products;
    if (!productsId && products && Array.isArray(products) && products.length > 0) {
        productsId = products[0].product_id;
    }

    con.query(
        "INSERT INTO orders (date, status, total_amount, users_id, products_id) VALUES (?, ?, ?, ?, ?)",
        [
            req.body.orders_date || new Date().toISOString().slice(0, 19).replace('T', ' '),
            req.body.orders_status,
            req.body.orders_total_amount,
            req.body.orders_users_id,
            productsId
        ],
        (err, result) => {
            if (err) {
                console.error("Database Error:", err);
                return res.status(500).json({
                    "Status": "Error",
                    "Message": "Database insertion failed",
                    "Error": err.sqlMessage
                });
            }

            const orderId = result.insertId;

            // If products are provided, insert into order_products (m:m)
            if (products && Array.isArray(products) && products.length > 0) {
                const values = products.map(p => [orderId, p.product_id, p.quantity || 1]);
                con.query(
                    "INSERT INTO order_products (order_id, product_id, quantity) VALUES ?",
                    [values],
                    (err2) => {
                        if (err2) {
                            console.error("order_products insert error:", err2);
                        }
                    }
                );
            } else if (req.body.orders_products_id) {
                // Backward compatibility: single product
                con.query(
                    "INSERT INTO order_products (order_id, product_id, quantity) VALUES (?, ?, 1)",
                    [orderId, req.body.orders_products_id],
                    (err2) => {
                        if (err2) {
                            console.error("order_products insert error:", err2);
                        }
                    }
                );
            }

            res.json({
                "Status": "OK",
                "Message": "order created successfully",
                "orderId": orderId
            });
        }
    );
});


router.delete('/', (req, res) => {
    const orders_id = req.query.id;
    if (!orders_id) {
        return res.status(400).json({ "Status": "Error", "Message": "Missing order ID" });
    }

    // 1. Delete associated deliveries first
    con.query("DELETE FROM delivery WHERE orders_id = ?", [orders_id], function (err1) {
        if (err1) {
            console.error("Error deleting deliveries:", err1);
            return res.status(500).json({ "Status": "Error", "Message": "Failed to delete related deliveries." });
        }

        // 2. Delete associated payments next
        con.query("DELETE FROM payments WHERE orders_id = ?", [orders_id], function (err2) {
            if (err2) {
                console.error("Error deleting payments:", err2);
                return res.status(500).json({ "Status": "Error", "Message": "Failed to delete related payments." });
            }

            // 3. Delete associated order product relations
            con.query("DELETE FROM order_products WHERE order_id = ?", [orders_id], function (err3) {
                if (err3) {
                    console.error("Error deleting order products:", err3);
                    return res.status(500).json({ "Status": "Error", "Message": "Failed to delete related order products." });
                }

                // 4. Finally delete the parent order row
                con.query("DELETE FROM orders WHERE id = ?", [orders_id], function (err4, result) {
                    if (err4) {
                        console.error("Error deleting order:", err4);
                        return res.status(500).json({ "Status": "Error", "Message": "Failed to delete the order record." });
                    }
                    res.json({ "Status": "OK", "Message": "Order " + orders_id + " and all related records deleted successfully." });
                    console.log("Order " + orders_id + " cleanly deleted.");
                });
            });
        });
    });
});


router.put('/:id', (req, res) => {
    console.log("PUT Request Received");
    
    let query = "UPDATE orders SET date = ?, status = ?, total_amount = ?, users_id = ?";
    let params = [req.body.orders_date, req.body.orders_status, req.body.orders_total_amount, req.body.orders_users_id];

    // Only update products_id if it is explicitly provided (to avoid setting it to NULL on basic order updates)
    if (req.body.orders_products_id !== undefined) {
        query += ", products_id = ?";
        params.push(req.body.orders_products_id);
    }

    query += " WHERE id = ?";
    params.push(req.params.id);

    con.query(query, params,
        function (err, result, fields) {
            if (err) {
                return res.status(500).json({ "Status": "Error", "Message": err.message });
            }
            res.json({ "Status": "OK", "Message": "orders updated successfully", "AffectedRows": result.affectedRows });
            console.log("Record Id [" + req.params.id + "] is Updated Successfully");
        });
});

// --- Order Products (m:m Associative Entity) ---

// Get all products for a specific order
router.get('/:id/products', (req, res) => {
    const orderId = req.params.id;
    con.query(
        `SELECT op.id as order_product_id, op.product_id, op.quantity, p.name, p.price, p.category
         FROM order_products op
         JOIN products p ON op.product_id = p.id
         WHERE op.order_id = ?`,
        [orderId],
        (err, result) => {
            if (err) return res.status(500).json({ "Status": "Error", "Message": err.message });
            res.json(result);
        }
    );
});

// Add a product to an order
router.post('/:id/products', (req, res) => {
    const orderId = req.params.id;
    const { product_id, quantity } = req.body;

    if (!product_id) {
        return res.status(400).json({ "Status": "Error", "Message": "product_id is required" });
    }

    con.query(
        "INSERT INTO order_products (order_id, product_id, quantity) VALUES (?, ?, ?)",
        [orderId, product_id, quantity || 1],
        (err, result) => {
            if (err) {
                return res.status(500).json({ "Status": "Error", "Message": err.message });
            }
            res.json({
                "Status": "OK",
                "Message": "Product added to order successfully",
                "orderProductId": result.insertId
            });
        }
    );
});

// Remove a product from an order
router.delete('/:id/products', (req, res) => {
    const orderId = req.params.id;
    const productId = req.query.product_id;

    if (!productId) {
        return res.status(400).json({ "Status": "Error", "Message": "product_id query parameter is required" });
    }

    con.query(
        "DELETE FROM order_products WHERE order_id = ? AND product_id = ?",
        [orderId, productId],
        (err, result) => {
            if (err) {
                return res.status(500).json({ "Status": "Error", "Message": err.message });
            }
            res.json({
                "Status": "OK",
                "Message": "Product removed from order successfully",
                "AffectedRows": result.affectedRows
            });
        }
    );
});

// Search any column using LIKE across multiple columns
router.get('/search', (req, res) => {
    const search = req.query.search;
    if (!search) {
        return res.status(400).json({ "Status": "Error", "Message": "Missing search parameter" });
    }

    const searchTerm = `%${search}%`;
    const query = `
        SELECT o.*, 
            GROUP_CONCAT(DISTINCT p.name SEPARATOR ', ') as product_name
        FROM orders o
        LEFT JOIN order_products op ON o.id = op.order_id
        LEFT JOIN products p ON op.product_id = p.id
        LEFT JOIN users u ON o.users_id = u.id
        WHERE o.status LIKE ? 
           OR o.total_amount LIKE ? 
           OR o.users_id LIKE ?
           OR u.name LIKE ?
           OR u.email LIKE ?
        GROUP BY o.id
        ORDER BY o.id ASC
        LIMIT 50
    `;

    con.query(query, [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm], function (err, result, fields) {
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json(result);
        console.log(result);
    });
    console.log(`Incoming SEARCH Request for orders: ${search}`);
});

module.exports = router;
