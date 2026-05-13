const express = require('express'); //express is a web framework for Node.js
const router = express.Router();  // This is the crucial line you might be missing


//reviews APIs

router.get('/', (req, res) => {
    var review_id = req.query.id;

    // 1. If no ID is provided, return ALL reviews
    if (!review_id) {
        con.query("SELECT * FROM reviews", function (err, result) {
            if (err) throw err;
            res.json(result);
            console.log("Returned all reviews");
        });
    } 
    // 2. Handle the '%' wildcard search
    else if (review_id === '%') {
        con.query("SELECT * FROM reviews WHERE id LIKE ?", [review_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } 
    // 3. Handle a specific ID search
    else {
        con.query("SELECT * FROM reviews WHERE id = ?", [review_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    }
});

    router.post('/', (req, res) => {
        // Validate using the actual field names being sent
        const requiredFields = ['reviews_rate','reviews_text', 'reviews_user_id'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
    
        if (missingFields.length > 0) {
            return res.status(400).json({
                "Status": "Error",
                "Message": `Missing required fields: ${missingFields.join(', ')}`
            });
        }
    
        // Database insertion - use the prefixed field names
        con.query(
            "INSERT INTO reviews (rate, text, user_id) VALUES (?, ?, ?)", 
            [
        
                req.body.reviews_rate,
                req.body.reviews_text,
                 req.body.reviews_user_id,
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
                    "Message": "Review created successfully",
                    "reviewId": result.insertId
                });
            }
        );
    });
        
    router.delete('/',(req,res)=>{
        var review_id= req.query.id;
        con.query("DELETE FROM reviews where id = ?", [review_id], function (err, result, fields) {
        if (err) throw err;
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
        });
        });

        router.put('/:id', (req, res) => 
            { console.log("PUT Request Received");         
            con.query("UPDATE reviews SET rate = ?, text = ?, user_id = ? WHERE id = ?", 
            [req.body.reviews_rate, req.body.reviews_text, req.body.reviews_user_id, req.params.id], 
            function (err, result, fields) 
            { if (err) throw err; 
                res.json({ "Status": "OK", "Message": "review updated successfully", "AffectedRows": result.affectedRows }); 
                console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
            }); 
        });

router.get('/search',(req,res)=>{
    keyword = req.query.keyword;
    keyvalue = req.query.keyvalue;
    sort = req.query.sort;
    con.query("SELECT * FROM reviews where "+keyword+" = ? order by id " + sort , [keyvalue],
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