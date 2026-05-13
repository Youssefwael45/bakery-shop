const express = require('express'); //express is a web framework for Node.js
const router = express.Router();  // This is the crucial line you might be missing


// order APIS

router.get('/', (req, res) => {
    const orders_id = req.query.id;

    // Check if the user wants ALL orders (either by sending '%' or leaving it blank)
    if (orders_id === '%' || !orders_id) {
        const queryAll = "SELECT * FROM orders";
        con.query(queryAll, (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
            console.log("Fetched all orders");
        });
    } else {
        // Query for a specific Order ID
        const querySpecific = "SELECT * FROM orders WHERE id = ?";
        con.query(querySpecific, [orders_id], (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
            console.log(`Fetched order ID: ${orders_id}`);
        });
    }
});


router.post('/', (req, res) => {
    // Validate required fields
    const requiredFields = ['orders_date', 'orders_status', 'orders_total_amount', 'orders_users_id', 'orders_products_id'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Database insertion 
    con.query(
        "INSERT INTO orders (date, status, total_amount, users_id, products_id) VALUES (?, ?, ?, ?, ?)", 
        [
            req.body.orders_date || new Date().toISOString().slice(0, 19).replace('T', ' '), // Default to current datetime
            req.body.orders_status,
            req.body.orders_total_amount, 
            req.body.orders_users_id,
            req.body.orders_products_id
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
                "Message": "order created successfully",
                "orderId": result.insertId
            });
        }
    );
});


router.delete('/',(req,res)=>{
    var orders_id= req.query.id;
    con.query("DELETE FROM orders where id = ?", [orders_id], function (err, result, fields) {
    if (err) throw err;
    res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
    console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
    });


    router.put('/:id', (req, res) => 
        { console.log("PUT Request Received");         
        con.query("UPDATE orders SET date = ?, status = ?, total_amount = ?, users_id = ?, products_id = ? WHERE id = ?", 
        [req.body.orders_date, req.body.orders_status, req.body.orders_total_amount, req.body.orders_users_id, req.body.orders_products_id, req.params.id], 
        function (err, result, fields) 
        { if (err) throw err; 
            res.json({ "Status": "OK", "Message": " orders updated successfully", "AffectedRows": result.affectedRows }); 
            console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
        }); 
        });

            // app.listen(PORT, () => console.log(`Your server is up and running on http://localhost:${PORT}`));

            router.get('/search',(req,res)=>{
                keyword = req.query.keyword;
                keyvalue = req.query.keyvalue;
                sort = req.query.sort;
                con.query("SELECT * FROM orders  where "+keyword+" = ? order by id " + sort , [keyvalue],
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