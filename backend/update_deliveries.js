const mysql = require('mysql2');
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bakery shop'
});

const query = `
    UPDATE delivery d 
    JOIN orders o ON d.orders_id = o.id 
    JOIN users u ON o.users_id = u.id 
    SET d.address = u.Address, 
        d.status = CASE 
            WHEN o.status = 'delivered' THEN 'Delivered' 
            ELSE 'Delivery is in progress' 
        END
`;

con.query(query, (err, res) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log(`Successfully updated ${res.affectedRows} delivery records with user addresses and order statuses!`);
    con.end();
});
