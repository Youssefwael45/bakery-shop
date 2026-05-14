const express = require('express');
const router = express.Router();

router.use(express.json());

// products table APIS:

router.get('/', (req, res) => {
    let product_id = req.query.id;

    if (product_id === '%' || !product_id) {
        con.query("SELECT * FROM products", function (err, result) {
            if (err) return res.status(500).json({ error: err.message });
            res.json(result);
        });
    } else {
        con.query("SELECT * FROM products WHERE id = ?", [product_id], function (err, result) {
            if (err) return res.status(500).json({ error: err.message });
            res.json(result);
        });
    }
    
    console.log(`Incoming GET for products: ${product_id}`);
});

router.post('/', (req, res) => {
    const requiredFields = ['products_name', 'products_category', 'products_price'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    console.log("Post Request Received");
    con.query(
        "INSERT INTO products (name, category, price) VALUES (?, ?, ?)", 
        [
            req.body.products_name,
            req.body.products_category,
            req.body.products_price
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
            
            res.json({
                "Status": "OK",
                "Message": "Product created successfully",
                "ProductId": result.insertId
            });
            console.log("Record Added"+ result.insertId);
        }
    );
});

router.delete('/', (req, res) => {
    var product_id = req.query.id;
    
    // Prevent deleting product if it exists in orders
    con.query("SELECT * FROM order_products WHERE product_id = ? LIMIT 1", [product_id], function (err, results) {
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        
        if (results.length > 0) {
            return res.status(400).json({
                "Status": "Error",
                "Message": "Cannot delete product. It exists in one or more orders."
            });
        }
        
        con.query("DELETE FROM products WHERE id = ?", [product_id], function (err, result, fields) {
            if (err) {
                return res.status(500).json({ "Status": "Error", "Message": err.message });
            }
            res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
            console.log("Delete Request Received for record ["+req.query.id+"] received");
        });
    });
});

router.put('/:id', (req, res) => { 
    console.log("PUT Request Received");         
    con.query("UPDATE products SET name = ?, category = ?, price = ? WHERE id = ?", 
    [req.body.products_name, req.body.products_category, req.body.products_price, req.params.id], 
    function (err, result, fields) { 
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({ "Status": "OK", "Message": "product updated successfully", "AffectedRows": result.affectedRows }); 
        console.log("Record Id ["+ req.params.id + "] is Updated Successfully");
    }); 
});

// Search any column using LIKE across multiple columns
router.get('/search', (req, res) => {
    const search = req.query.search;
    if (!search) {
        return res.status(400).json({ "Status": "Error", "Message": "Missing search parameter" });
    }
    
    const searchTerm = `%${search}%`;
    const query = `
        SELECT * FROM products 
        WHERE name LIKE ? 
           OR category LIKE ? 
           OR price LIKE ?
        ORDER BY id ASC
        LIMIT 50
    `;
    
    con.query(query, [searchTerm, searchTerm, searchTerm], function (err, result, fields) {
        if (err) {
            return res.status(500).json({"Status": "Error", "Message": err.message});
        }
        res.json(result);
        console.log(result);
    });
    console.log(`Incoming SEARCH Request for products: ${search}`);
});

module.exports = router;
