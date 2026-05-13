const express = require('express'); //express is a web framework for Node.js
const router = express.Router();  // This is the crucial line you might be missing


/// Connect to Database
router.use(express.json());


// users table APIs:
router.get('/', (req, res) => {
    var user_id = req.query.id;
    
    // If no ID is provided, get everyone
    if (!user_id) {
        con.query("SELECT * FROM users", function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } 
    // If ID is '%', use LIKE
    else if (user_id == '%') {
        con.query("SELECT * FROM users where id LIKE ?", [user_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    } 
    // Get specific ID
    else {
        con.query("SELECT * FROM users where id = ?", [user_id], function (err, result) {
            if (err) throw err;
            res.json(result);
        });
    }
});
    router.post('/', (req, res) => {
        // Input validation (now without user_id check)
        const requiredFields = ['user_name', 'user_email', 'user_password', 'user_role', 'user_Phone_number', 'user_Address'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
    
        if (missingFields.length > 0) {
            return res.status(400).json({
                "Status": "Error",
                "Message": `Missing required fields: ${missingFields.join(', ')}`
            });
        }
    
        // Database insertion (removed id from query)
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
                    "UserId": result.insertId  // This will return the auto-generated ID
                });
                console.log("Record Added"+ result.insertId);
            }
        );
    });

    router.delete('/',(req,res)=>{
        var user_id= req.query.id;
        con.query("DELETE FROM users where id = ?", [user_id], function (err, result, fields) {
        if (err) throw err;
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
        });
        });

        router.put('/:id', (req, res) => {
            console.log("PUT Request Received");
            con.query("UPDATE users SET name = ?, email = ?, password = ?, role = ?, Phone_number = ?, Address = ? WHERE id = ?",
            [req.body.user_name, req.body.user_email, req.body.user_password, req.body.user_role, req.body.user_Phone_number, req.body.user_Address, req.params.id], function (err, result,
            fields) {
                if (err) throw err;
                res.json({
                    "Status": "OK", 
                    "Message": "User updated successfully",
                    "AffectedRows": result.affectedRows
                });
                console.log("Record Id ["+ req.params.id + "] is Updated Successfully");;
            });
        });

               router.get('/search',(req,res)=>{
                keyword = req.query.keyword;
                keyvalue = req.query.keyvalue;
                sort = req.query.sort;
                con.query("SELECT * FROM users where "+keyword+" = ? order by id " + sort , [keyvalue],
                function (err, result, fields) {
                if (err) {res.json({"Status": "Error","Message": err});}
                else{
                res.json(result);
                console.log(result);
                }
                });
                console.log (`Incoming SEARCH Request`);
                });

        router.get('/login',(req,res)=>{
            con.query("SELECT * FROM users where email = ? and password= ?",
            [req.body.email, req.body.password], function (err, result, fields) {
                if (err) {res.json({"Status": "Error","Message": err});}
               else{
               if (result.length == 0){
               res.json({"Status": "Error","Message": "Authentication Failed, Check username or password ...!!!"}); 
                   console.log(result);
                    }
                   else{
                   res.json({"Status": "OK","Message": "Loged In Successfully"});
                   console.log(result);
                    }
                    }
                   });
                   console.log (`Incoming SEARCH Request`);
               });


        module.exports= router;