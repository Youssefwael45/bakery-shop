const express = require('express');
const router = express.Router();

//delivery  APIs

router.get('/', (req, res) => {
    var delivery_id = req.query.id;

    if (!delivery_id) {
        con.query("SELECT * FROM delivery", function (err, result) {
            if (err) {
                console.error(err);
                return res.status(500).json({ status: "Error", message: "Database query failed" });
            }
            res.json(result);
            console.log("Fetched all delivery records");
        });
    } else if (delivery_id === '%') {
        con.query("SELECT * FROM delivery WHERE id LIKE ?", [delivery_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } else {
        con.query("SELECT * FROM delivery WHERE id = ?", [delivery_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    }
});


router.post('/', (req, res) => {
    const requiredFields = ['delivery_address', 'delivery_status', 'delivery_estimated_date', 'delivery_orders_id'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Auto-generate tracking number if not provided (DB column is NOT NULL)
    const trackingNumber = req.body.delivery_tracking_number ||
        'TRK-' + Math.random().toString(36).substring(2, 8).toUpperCase();

    // actual_date defaults to estimated_date; arrival_time defaults to 0
    const actualDate    = req.body.delivery_actual_date   || req.body.delivery_estimated_date;
    const arrivalTime   = req.body.delivery_arrival_time  || 0;

    con.query(
        "INSERT INTO delivery (address, status, tracking_number, estimated_date, actual_date, arrival_time, orders_id) VALUES (?, ?, ?, ?, ?, ?, ?)", 
        [
            req.body.delivery_address,
            req.body.delivery_status,
            trackingNumber,
            req.body.delivery_estimated_date,
            actualDate,
            arrivalTime,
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
                "deliveryId": result.insertId,
                "trackingNumber": trackingNumber
            });
        }
    );
});



    
router.delete('/', (req, res) => {
    var delivery_id = req.query.id;
    con.query("DELETE FROM delivery WHERE id = ?", [delivery_id], function (err, result, fields) {
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
});


router.put('/:id', (req, res) => { 
    console.log("PUT Request Received");         
    con.query("UPDATE delivery SET address = ?, status = ?, tracking_number = ?, estimated_date = ?, actual_date = ?, arrival_time = ?, orders_id = ? WHERE id = ?", 
    [req.body.delivery_address, 
    req.body.delivery_status,
    req.body.delivery_tracking_number,
    req.body.delivery_estimated_date,
    req.body.delivery_actual_date,
    req.body.delivery_arrival_time,
    req.body.delivery_orders_id,
    req.params.id], 
    function (err, result, fields) { 
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({ "Status": "OK", "Message": "delivery updated successfully", "AffectedRows": result.affectedRows }); 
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
        SELECT * FROM delivery 
        WHERE address LIKE ? 
           OR status LIKE ? 
           OR tracking_number LIKE ?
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
    console.log(`Incoming SEARCH Request for delivery: ${search}`);
});

module.exports = router;
