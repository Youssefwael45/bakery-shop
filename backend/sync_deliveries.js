const mysql = require('mysql2');
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bakery shop'
});

con.query('SELECT id, status FROM orders', (err, orders) => {
    if (err) throw err;
    
    con.query('SELECT orders_id FROM delivery', (err2, existing) => {
        if (err2) throw err2;
        
        const existingIds = existing.map(e => e.orders_id);
        const newDeliveries = orders
            .filter(o => !existingIds.includes(o.id))
            .map(o => [
                "New Cairo, District 5", // Default Egyptian Address
                o.status === "delivered" ? "Delivered" : "Delivery is in progress",
                Math.floor(1000 + Math.random() * 9000),
                new Date(),
                new Date(),
                45,
                o.id
            ]);

        if (newDeliveries.length > 0) {
            con.query('INSERT INTO delivery (address, status, tracking_number, estimated_date, actual_date, arrival_time, orders_id) VALUES ?', [newDeliveries], (err3) => {
                if (err3) throw err3;
                console.log(`Added ${newDeliveries.length} missing delivery records!`);
                con.end();
            });
        } else {
            console.log("All orders already have delivery records.");
            con.end();
        }
    });
});
