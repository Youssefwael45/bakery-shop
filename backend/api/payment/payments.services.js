const express = require('express');
const router = express.Router();

//payment APIs

router.get('/', (req, res) => {
    const payments_id = req.query.id;

    if (!payments_id) {
        con.query("SELECT * FROM payments", function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "Error", message: err.message });
            }
            res.json(result);
        });
    } else if (payments_id === '%') {
        con.query("SELECT * FROM payments WHERE id LIKE ?", [payments_id], function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "Error", message: err.message });
            }
            res.json(result);
        });
    } else {
        con.query("SELECT * FROM payments WHERE id = ?", [payments_id], function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "Error", message: err.message });
            }
            res.json(result);
        });
    }
});


router.post('/', (req, res) => {
    // When payment succeeds, get user ID from authenticated request:
    // const userId = req.user ? req.user.id : req.body.payments_user_id;
    // This example uses the body value; in production use req.user.id after JWT auth.
    const userId = req.body.payments_user_id;

    const requiredFields = ['payments_payment_date', 'payments_payment_method', 'payments_amount', "payments_orders_id"];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    con.query(
        "INSERT INTO payments (payment_date, payment_method, amount, user_id, orders_id) VALUES (?, ?, ?, ?, ?)", 
        [
            req.body.payments_payment_date || new Date().toISOString().slice(0, 19).replace('T', ' '),
            req.body.payments_payment_method,
            req.body.payments_amount,
            userId,
            req.body.payments_orders_id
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
                "Message": "payment created successfully",
                "paymentID": result.insertId
            });
        }
    );
});


    
router.delete('/', (req, res) => {
    var payments_id = req.query.id;
    con.query("DELETE FROM payments WHERE id = ?", [payments_id], function (err, result, fields) {
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
});


router.put('/:id', (req, res) => { 
    console.log("PUT Request Received");         
    con.query("UPDATE payments SET payment_date = ?, payment_method = ?, amount = ?, user_id = ?, orders_id = ? WHERE id = ?" , 
    [req.body.payments_payment_date, req.body.payments_payment_method, req.body.payments_amount, req.body.payments_user_id, req.body.payments_orders_id, req.params.id], 
    function (err, result, fields) { 
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({ "Status": "OK", "Message": "payment updated successfully", "AffectedRows": result.affectedRows }); 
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
        SELECT p.* FROM payments p
        LEFT JOIN users u ON p.user_id = u.id
        WHERE p.payment_method LIKE ? 
           OR p.amount LIKE ? 
           OR p.user_id LIKE ?
           OR p.payment_date LIKE ?
           OR u.name LIKE ?
           OR u.email LIKE ?
        ORDER BY p.id ASC
        LIMIT 50
    `;
    
    con.query(query, [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm, searchTerm], function (err, result, fields) {
        if (err) {
            return res.status(500).json({"Status": "Error", "Message": err.message});
        }
        res.json(result);
        console.log(result);
    });
    console.log(`Incoming SEARCH Request for payments: ${search}`);
});

module.exports = router;
