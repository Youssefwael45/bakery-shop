const express = require('express'); //express is a web framework for Node.js
const router = express.Router();  // This is the crucial line you might be missing

//delivery  APIs

router.get('/', (req, res) => {
    var delivery_id = req.query.id;

    // 1. If no ID is provided, return all deliveries
    if (!delivery_id) {
        con.query("SELECT * FROM delivery", function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "Error", message: "Database query failed" });
            }
            res.json(result);
            console.log("Fetched all delivery records");
        });
    } 
    // 2. Handle wildcard search (e.g., ?id=%)
    else if (delivery_id === '%') {
        con.query("SELECT * FROM delivery WHERE id LIKE ?", [delivery_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } 
    // 3. Handle specific ID search (e.g., ?id=5)
    else {
        con.query("SELECT * FROM delivery WHERE id = ?", [delivery_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    }
});


router.post('/', (req, res) => {
    // Validate required fields
    const requiredFields = ['delivery_address', 'delivery_status', 'delivery_tracking_number', 'delivery_estimated_date', 'delivery_actual_date', 'delivery_arrival_time', 'delivery_orders_id'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Database insertion with registration date
    con.query(
        "INSERT INTO delivery (address, status, tracking_number, estimated_date, actual_date, arrival_time, orders_id) VALUES (?, ?, ?, ?, ?, ?, ?)", 
        [
            req.body.delivery_address,
            req.body.delivery_status,
            req.body.delivery_tracking_number,
            req.body.delivery_estimated_date,
            req.body.delivery_actual_date,
            req.body.delivery_arrival_time,
            req.body.delivery_orders_id,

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
                "Message": "delivery created successfully",
                "deliveryId": result.insertId
            });
        }
    );
});


    
router.delete('/',(req,res)=>{
    var delivery_id= req.query.id;
    con.query("DELETE FROM delivery where id = ?", [delivery_id], function (err, result, fields) {
    if (err) throw err;
    res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
    console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
    });


    router.put('/:id', (req, res) => 
        { console.log("PUT Request Received");         
        con.query("UPDATE delivery SET address = ?, status = ?, tracking_number = ?, estimated_date = ?, actual_date = ?, arrival_time = ?, orders_id = ? WHERE id = ?", 
        [req.body.delivery_address, 
        req.body.delivery_status,
        req.body.delivery_tracking_number,
        req.body.delivery_estimated_date,
        req.body.delivery_actual_date,
        req.body.delivery_arrival_time,
        req.body.delivery_orders_id,
        req.params.id], 
        function (err, result, fields) 
        { if (err) throw err; 
            res.json({ "Status": "OK", "Message": "delivery updated successfully", "AffectedRows": result.affectedRows }); 
            console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
        }); 
        });

router.get('/search',(req,res)=>{
    keyword = req.query.keyword;
    keyvalue = req.query.keyvalue;
    sort = req.query.sort;
    con.query("SELECT * FROM delivery where "+keyword+" = ? order by id " + sort , [keyvalue],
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