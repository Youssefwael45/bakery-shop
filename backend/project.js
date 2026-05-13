const mysql = require('mysql2'); //Database functionality
const express = require('express'); //express is a web framework for Node.js
const bodyParser = require('body-parser');
const PORT= 5000; //Server Listening Port
const app = express(); // create app from express object

app.use(bodyParser.json()); // for parsing application/json
app.use(bodyParser.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

/// Connect to Database
global.con = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "eventspark"
});
con.connect(function(err) {
if (err) throw err;
});
app.get('/', (req, res) => {
    console.log(`Incoming Request http://localhost:${PORT}`);  // Fixed: using backticks
    res.status(200).send("<H1>Welcome To Node.js Server</H1>")
});
// users table APIs:
app.get('/users',(req,res)=>{
    var user_id= req.query.id;
    if (user_id == '%'){
    con.query("SELECT * FROM users where id LIKE ?", [user_id], function (err, result, fields)
    {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
    }
    else{
    con.query("SELECT * FROM users where id = ?", [user_id], function (err, result, fields) {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
    }
    });
    app.post('/users', (req, res) => {
        // Input validation (now without user_id check)
        const requiredFields = ['user_name', 'user_email', 'user_password', 'user_role'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
    
        if (missingFields.length > 0) {
            return res.status(400).json({
                "Status": "Error",
                "Message": `Missing required fields: ${missingFields.join(', ')}`
            });
        }
    
        // Database insertion (removed id from query)
        con.query(
            "INSERT INTO users (name, email, password, role, created_at) VALUES (?, ?, ?, ?, ?)", 
            [
                req.body.user_name,
                req.body.user_email,
                req.body.user_password,
                req.body.user_role,
                req.body.user_created_at || new Date().toISOString().slice(0, 19).replace('T', ' ')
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
            }
        );
    });

    app.delete('/users',(req,res)=>{
        var user_id= req.query.id;
        con.query("DELETE FROM users where id = ?", [user_id], function (err, result, fields) {
        if (err) throw err;
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
        });
        });

        app.put('/users/:id', (req, res) => {
            console.log("PUT Request Received");
            con.query("UPDATE users SET name = ?, email = ?, password = ?, role = ? WHERE id = ?",
            [req.body.user_name, req.body.user_email, req.body.user_password, req.body.user_role, req.params.id], function (err, result,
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

    // Tickets table APIs:

    app.get('/tickets',(req,res)=>{
        var ticket_id= req.query.id;
        if (ticket_id == '%'){
        con.query("SELECT * FROM tickets where id LIKE ?", [ticket_id], function (err, result, fields)
        {
        if (err) throw err;
        res.json(result);
        console.log(result);
        });
        }
        else{
        con.query("SELECT * FROM tickets where id = ?", [ticket_id], function (err, result, fields) {
        if (err) throw err;
        res.json(result);
        console.log(result);
        });
        }
        });

        app.post('/tickets', (req, res) => {
    // Validate using the actual field names being sent
    const requiredFields = ['tickets_registration_id', 'tickets_ticket_type', 'tickets_price'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Database insertion - use the prefixed field names
    con.query(
        "INSERT INTO tickets (registration_id, ticket_type, price) VALUES (?, ?, ?)", 
        [
            req.body.tickets_registration_id,
            req.body.tickets_ticket_type,
            req.body.tickets_price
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
                "Message": "Ticket created successfully",
                "ticketId": result.insertId
            });
        }
    );
});

app.delete('/tickets',(req,res)=>{
    var ticket_id= req.query.id;
    con.query("DELETE FROM tickets where id = ?", [ticket_id], function (err, result, fields) {
    if (err) throw err;
    res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
    console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
    });

    app.put('/tickets/:id', (req, res) => 
        { console.log("PUT Request Received");         
        con.query("UPDATE tickets SET registration_id = ?, ticket_type = ?, price = ? WHERE id = ?", 
        [req.body.tickets_registration_id, req.body.tickets_ticket_type, req.body.tickets_price, req.params.id], 
        function (err, result, fields) 
        { if (err) throw err; 
            res.json({ "Status": "OK", "Message": "ticket updated successfully", "AffectedRows": result.affectedRows }); 
            console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
        }); 
    });

    //reviews APIs

    app.get('/reviews',(req,res)=>{
        var review_id= req.query.id;
        if (review_id == '%'){
        con.query("SELECT * FROM reviews where id LIKE ?", [review_id], function (err, result, fields)
        {
        if (err) throw err;
        res.json(result);
        console.log(result);
        });
        }
        else{
        con.query("SELECT * FROM reviews where id = ?", [review_id], function (err, result, fields) {
        if (err) throw err;
        res.json(result);
        console.log(result);
        });
        }
        });

        app.post('/reviews', (req, res) => {
            // Validate using the actual field names being sent
            const requiredFields = ['reviews_user_id', 'reviews_event_id', 'reviews_rating', 'reviews_review_text'];
            const missingFields = requiredFields.filter(field => !req.body[field]);
        
            if (missingFields.length > 0) {
                return res.status(400).json({
                    "Status": "Error",
                    "Message": `Missing required fields: ${missingFields.join(', ')}`
                });
            }
        
            // Database insertion - use the prefixed field names
            con.query(
                "INSERT INTO reviews (user_id, event_id, rating, review_text, created_at) VALUES (?, ?, ?, ?, ?)", 
                [
                    req.body.reviews_user_id,
                    req.body.reviews_event_id,
                    req.body.reviews_rating,
                    req.body.reviews_review_text,
                    req.body.user_created_at || new Date().toISOString().slice(0, 19).replace('T', ' ')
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
            
        app.delete('/reviews',(req,res)=>{
            var review_id= req.query.id;
            con.query("DELETE FROM reviews where id = ?", [review_id], function (err, result, fields) {
            if (err) throw err;
            res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
            console.log("Delete Request Received for record ["+req.query.id+"] received");
            });
            });

            app.put('/reviews/:id', (req, res) => 
                { console.log("PUT Request Received");         
                con.query("UPDATE reviews SET user_id = ?, event_id = ?, rating = ?, review_text = ? WHERE id = ?", 
                [req.body.reviews_user_id, req.body.reviews_event_id, req.body.reviews_rating, req.body.reviews_review_text, req.params.id], 
                function (err, result, fields) 
                { if (err) throw err; 
                    res.json({ "Status": "OK", "Message": "review updated successfully", "AffectedRows": result.affectedRows }); 
                    console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
                }); 
            });

            app.get('/', (req, res) => {
    console.log(`Incoming Request http://localhost:${PORT}`);  // Fixed: using backticks
    res.status(200).send("<H1>Welcome To Node.js Server</H1>")
});
// users table APIs:
app.get('/users',(req,res)=>{
    var user_id= req.query.id;
    if (user_id == '%'){
    con.query("SELECT * FROM users where id LIKE ?", [user_id], function (err, result, fields)
    {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
    }
    else{
    con.query("SELECT * FROM users where id = ?", [user_id], function (err, result, fields) {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
    }
    });



     //registration  APIs

     app.get('/registrations',(req,res)=>{
        var registration_id= req.query.id;
        if (registration_id == '%'){
        con.query("SELECT * FROM registrations where id LIKE ?", [registration_id], function (err, result, fields)
        {
        if (err) throw err;
        res.json(result);
        console.log(result);
        });
        }
        else{
        con.query("SELECT * FROM registrations where id = ?", [registration_id], function (err, result, fields) {
        if (err) throw err;
        res.json(result);
        console.log(result);
        });
     }
       });


    app.post('/registrations', (req, res) => {
        // Validate required fields
        const requiredFields = ['user_id', 'event_id'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
    
        if (missingFields.length > 0) {
            return res.status(400).json({
                "Status": "Error",
                "Message": `Missing required fields: ${missingFields.join(', ')}`
            });
        }
    
        // Database insertion with registration date
        con.query(
            "INSERT INTO registrations (user_id, event_id, registration_date) VALUES (?, ?, ?)", 
            [
                req.body.user_id,
                req.body.event_id,
                req.body.registration_date || new Date().toISOString().slice(0, 19).replace('T', ' ') // Default to current datetime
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
                    "Message": "Registration created successfully",
                    "registrationId": result.insertId
                });
            }
        );
    });


        
    app.delete('/registrations',(req,res)=>{
        var registrations_id= req.query.id;
        con.query("DELETE FROM registrations where id = ?", [registrations_id], function (err, result, fields) {
        if (err) throw err;
        res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
        console.log("Delete Request Received for record ["+req.query.id+"] received");
        });
        });


        app.put('/registrations/:id', (req, res) => 
            { console.log("PUT Request Received");         
            con.query("UPDATE registrations SET user_id = ?, event_id = ?, registration_date = ? WHERE id = ?" , 
            [req.body.registraions_user_id, req.body.registrations_event_id, req.body.registrations_registration_date, req.params.id], 
            function (err, result, fields) 
            { if (err) throw err; 
                res.json({ "Status": "OK", "Message": "regiatrations updated successfully", "AffectedRows": result.affectedRows }); 
                console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
            }); 
        });

//categories  APIs

app.get('/categories',(req,res)=>{
    var categories_id= req.query.id;
    if (categories_id == '%'){
    con.query("SELECT * FROM categories where id LIKE ?", [categories_id], function (err, result, fields)
    {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
    }
    else{
    con.query("SELECT * FROM categories where id = ?", [categories_id], function (err, result, fields) {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
 }
       });


app.post('/categories', (req, res) => {
    // Validate required fields
    const requiredFields = ['categories_category_name'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Database insertion with registration date
    con.query(
        "INSERT INTO categories (category_name) VALUES (?)", 
        [
            req.body.categories_category_name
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
                "Message": "category created successfully",
                "categoryId": result.insertId
            });
        }
    );
});


    
app.delete('/categories',(req,res)=>{
    var categories_id= req.query.id;
    con.query("DELETE FROM categories where id = ?", [categories_id], function (err, result, fields) {
    if (err) throw err;
    res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
    console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
    });


    app.put('/categories/:id', (req, res) => 
        { console.log("PUT Request Received");         
        con.query("UPDATE categories SET category_name = ? WHERE id = ?", 
        [req.body.categories_category_name, req.params.id], 
        function (err, result, fields) 
        { if (err) throw err; 
            res.json({ "Status": "OK", "Message": "categories updated successfully", "AffectedRows": result.affectedRows }); 
            console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
        }); 
        });
       
// events APIS

app.get('/events',(req,res)=>{
    var events_id= req.query.id;
    if (events_id == '%'){
    con.query("SELECT * FROM events where id LIKE ?", [events_id], function (err, result, fields)
    {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
    }
    else{
    con.query("SELECT * FROM events where id = ?", [events_id], function (err, result, fields) {
    if (err) throw err;
    res.json(result);
    console.log(result);
    });
 }
       });


app.post('/events', (req, res) => {
    // Validate required fields
    const requiredFields = ['events_title', 'events_description', 'events_date_time', 'events_location', 'events_organizer_id'];
    const missingFields = requiredFields.filter(field => !req.body[field]);

    if (missingFields.length > 0) {
        return res.status(400).json({
            "Status": "Error",
            "Message": `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    // Database insertion 
    con.query(
        "INSERT INTO events (title, description, date_time, location, organizer_id, created_at) VALUES (?, ?, ?, ?, ? ,?)", 
        [
            req.body.events_title,
            req.body.events_description,
            req.body.events_date_time,
            req.body.events_location,
            req.body.events_organizer_id,
            req.body.events_created_at || new Date().toISOString().slice(0, 19).replace('T', ' ') // Default to current datetime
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
                "Message": "Registration created successfully",
                "registrationId": result.insertId
            });
        }
    );
});


app.delete('/events',(req,res)=>{
    var events_id= req.query.id;
    con.query("DELETE FROM events where id = ?", [events_id], function (err, result, fields) {
    if (err) throw err;
    res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
    console.log("Delete Request Received for record ["+req.query.id+"] received");
    });
    });


    app.put('/events/:id', (req, res) => 
        { console.log("PUT Request Received");         
        con.query("UPDATE events SET title = ?, description = ?, location = ?, organizer_id = ?, created_at = ? WHERE id = ?", 
        [req.body.events_title, req.body.events_description, req.body.events_location, req.body.events_organizer_id, req.body.events_created_at, req.params.id], 
        function (err, result, fields) 
        { if (err) throw err; 
            res.json({ "Status": "OK", "Message": " events updated successfully", "AffectedRows": result.affectedRows }); 
            console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
        }); 
        });

            app.listen(PORT, () => console.log(`Your server is up and running on http://localhost:${PORT}`));



            
app.get('/login',(req,res)=>{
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
                