const express = require('express'); //express is a web framework for Node.js
const router = express.Router();  // This is the crucial line you might be missing


/// Connect to Database
router.use(express.json());


// products table APIS:

router.get('/', (req, res) => {
    let product_id = req.query.id;

    // If product_id is '%' or undefined, we want all products
    if (product_id === '%' || !product_id) {
        // Query to get everything
        con.query("SELECT * FROM products", function (err, result) {
            if (err) return res.status(500).json({ error: err.message });
            res.json(result);
        });
    } else {
        // Query for a specific ID
        con.query("SELECT * FROM products WHERE id = ?", [product_id], function (err, result) {
            if (err) return res.status(500).json({ error: err.message });
            res.json(result);
        });
    }
    
    console.log(`Incoming GET for products: ${product_id}`);
});

    router.post('/', (req, res) => {
// Validate using the actual field names being sent
const requiredFields = ['products_name', 'products_category', 'products_price'];
const missingFields = requiredFields.filter(field => !req.body[field]);

if (missingFields.length > 0) {
    return res.status(400).json({
        "Status": "Error",
        "Message": `Missing required fields: ${missingFields.join(', ')}`
    });
}

// Database insertion - use the prefixed field names
console.log("Post Request Received");
con.query(
    "INSERT INTO products (name, category, price) VALUES (?, ?, ?)", 
    [
        req.body.products_name,
        req.body.products_category,
        req.body.products_price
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
            "Message": "Product created successfully",
            "ProductId": result.insertId
        });
        console.log("Record Added"+ result.insertId);
    }
);
});

router.delete('/',(req,res)=>{
var product_id= req.query.id;
con.query("DELETE FROM products where id = ?", [product_id], function (err, result, fields) {
if (err) throw err;
res.json({"Status":"OK", "Message" : "Record Id ["+req.query.id+"] deleted Successfully"});
console.log("Delete Request Received for record ["+req.query.id+"] received");
});
});

router.put('/:id', (req, res) => 
    { console.log("PUT Request Received");         
    con.query("UPDATE products SET name = ?, category = ?, price = ? WHERE id = ?", 
    [req.body.products_name, req.body.products_category, req.body.products_price, req.params.id], 
    function (err, result, fields) 
    { if (err) throw err; 
        res.json({ "Status": "OK", "Message": "product updated successfully", "AffectedRows": result.affectedRows }); 
        console.log("Record Id ["+ req.params.id + "] is Updated Successfully");; 
    }); 
});

router.get('/search',(req,res)=>{
    keyword = req.query.keyword;
    keyvalue = req.query.keyvalue;
    sort = req.query.sort;
    con.query("SELECT * FROM products where "+keyword+" = ? order by id " + sort , [keyvalue],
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