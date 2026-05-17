const express = require('express');
const router = express.Router();

router.use(express.json());

// users table APIs:
router.get('/', (req, res) => {
    var user_id = req.query.id;
    
    if (!user_id) {
        con.query("SELECT * FROM users", function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } else if (user_id == '%') {
        con.query("SELECT * FROM users WHERE id LIKE ?", [user_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } else {
        con.query("SELECT * FROM users WHERE id = ?", [user_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    }
});

router.post('/', (req, res) => {
    const requiredFields = ['user_name', 'user_email', 'user_password', 'user_role', 'user_Phone_number', 'user_Address'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    console.log("Post Request Received");
    con.query(
        "INSERT INTO users (name, email, password, role, Phone_number, Address) VALUES (?, ?, ?, ?, ?, ?)", 
        [
            req.body.user_name,
            req.body.user_email,
            req.body.user_password,
            req.body.user_role,
            req.body.user_Phone_number,
            req.body.user_Address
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
                "Message": "User created successfully",
                "UserId": result.insertId
            });
            console.log("Record Added"+ result.insertId);
        }
    );
});

router.delete('/', (req, res) => {
    var user_id = req.query.id;
    con.query("DELETE FROM users WHERE id = ?", [user_id], function (err, result, fields) {
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
});

router.put('/:id', (req, res) => {
    console.log("PUT Request Received");
    con.query("UPDATE users SET name = ?, email = ?, password = ?, role = ?, Phone_number = ?, Address = ? WHERE id = ?",
    [req.body.user_name, req.body.user_email, req.body.user_password, req.body.user_role, req.body.user_Phone_number, req.body.user_Address, req.params.id], function (err, result, fields) {
        if (err) {
            return res.status(500).json({ "Status": "Error", "Message": err.message });
        }
        res.json({
            "Status": "OK", 
            "Message": "User updated successfully",
            "AffectedRows": result.affectedRows
        });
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
        SELECT * FROM users 
        WHERE name LIKE ? 
           OR email LIKE ? 
           OR role LIKE ?
           OR Phone_number LIKE ?
           OR Address LIKE ?
        ORDER BY id ASC
        LIMIT 50
    `;
    
    con.query(query, [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm], function (err, result, fields) {
        if (err) {
            return res.status(500).json({"Status": "Error", "Message": err.message});
        }
        res.json(result);
        console.log(result);
    });
    console.log(`Incoming SEARCH Request for users: ${search}`);
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ "Status": "Error", "Message": "Email and password are required" });
    }

    con.query("SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password], function (err, result, fields) {
        if (err) {
            console.error("Login Error:", err);
            return res.status(500).json({"Status": "Error","Message": "Database error during login"});
        }
        
        if (result.length == 0){
            res.json({"Status": "Error","Message": "Authentication Failed, Check email or password ...!!!"}); 
        } else {
            res.json({
                "Status": "OK",
                "Message": "Logged In Successfully",
                "User": {
                    "id": result[0].id,
                    "name": result[0].name,
                    "email": result[0].email,
                    "role": result[0].role
                }
            });
        }
    });
    console.log(`Login attempt for: ${email}`);
});

module.exports = router;
