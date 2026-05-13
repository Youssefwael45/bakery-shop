const express = require('express'); //express is a web framework for Node.js
const router = express.Router();  // This is the crucial line you might be missing


//payment APIs

router.get('/', (req, res) => {
    const payments_id = req.query.id;

    // 1. If NO ID is provided in the URL, return all payments
    if (!payments_id) {
        con.query("SELECT * FROM payments", function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "Error", message: err.message });
            }
            res.json(result);
        });
    } 
    // 2. If ID is '%', use your wildcard search
    else if (payments_id === '%') {
        con.query("SELECT * FROM payments WHERE id LIKE ?", [payments_id], function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "Error", message: err.message });
            }
            res.json(result);
        });
    } 
    // 3. If a specific ID is provided, find that exact payment
    else {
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
    // Validate required fields
    const requiredFields = ['payments_payment_date', 'payments_payment_method', 'payments_amount', 'payments_user_id', "payments_orders_id"];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Database insertion with payment date
    con.query(
        "INSERT INTO payments (payment_date, payment_method, amount, user_id, orders_id) VALUES (?, ?, ?, ?, ?)", 
        [
            req.body.payments_payment_date || new Date().toISOString().slice(0, 19).replace('T', ' '), // Default to current datetime 
            req.body.payments_payment_method,
            req.body.payments_amount,
            req.body.payments_user_id,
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


    
router.delete('/',(req,res)=>{
    var payments_id= req.query.id;
    con.query("DELETE FROM payments where id = ?", [payments_id], function (err, result, fields) {
    if (err) throw err;
    res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
    console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
    });


    router.put('/:id', (req, res) => 
        { console.log("PUT Request Received");         
        con.query("UPDATE payments SET payment_date = ?, payment_method = ?, amount = ?, user_id = ?, orders_id = ? WHERE id = ?" , 
        [req.body.payments_payment_date, req.body.payments_payment_method, req.body.payments_amount, req.body.payments_user_id, req.body.payments_orders_id, req.params.id], 
        function (err, result, fields) 
        { if (err) throw err; 
            res.json({ "Status": "OK", "Message": "payment updated successfully", "AffectedRows": result.affectedRows }); 
            console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
        }); 
    });

    router.get('/search',(req,res)=>{
        keyword = req.query.keyword;
        keyvalue = req.query.keyvalue;
        sort = req.query.sort;
        con.query("SELECT * FROM payments where "+keyword+" = ? order by id " + sort , [keyvalue],
        function (err, result, fields) {
        if (err) {res.json({"Status": "Error","Message": err});}
        else{
        res.json(result);
        console.log(result);
        }
        });
        console.log (`Incoming SEARCH Request`);
        });

module.exports= router;