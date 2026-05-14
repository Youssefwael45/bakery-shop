const express = require('express');
const router = express.Router();

//reviews APIs

router.get('/', (req, res) => {
    var review_id = req.query.id;

    if (!review_id) {
        con.query("SELECT * FROM reviews", function (err, result) {
            if (err) throw err;
            res.json(result);
            console.log("Returned all reviews");
        });
    } else if (review_id === '%') {
        con.query("SELECT * FROM reviews WHERE id LIKE ?", [review_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } else {
        con.query("SELECT * FROM reviews WHERE id = ?", [review_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    }
});

router.post('/', (req, res) => {
    const requiredFields = ['reviews_rate','reviews_text', 'reviews_user_id'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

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
    
router.delete('/', (req, res) => {
    var review_id = req.query.id;
    con.query("DELETE FROM reviews WHERE id = ?", [review_id], function (err, result, fields) {
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
});

router.put('/:id', (req, res) => { 
    console.log("PUT Request Received");         
    con.query("UPDATE reviews SET rate = ?, text = ?, user_id = ? WHERE id = ?", 
    [req.body.reviews_rate, req.body.reviews_text, req.body.reviews_user_id, req.params.id], 
    function (err, result, fields) { 
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({ "Status": "OK", "Message": "review updated successfully", "AffectedRows": result.affectedRows }); 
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
        SELECT * FROM reviews 
        WHERE rate LIKE ? 
           OR text LIKE ? 
           OR user_id LIKE ?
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
    console.log(`Incoming SEARCH Request for reviews: ${search}`);
});

module.exports = router;
