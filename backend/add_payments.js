const mysql = require('mysql2');
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bakery shop'
});

const query = "SELECT id, total_amount, users_id FROM orders WHERE status = 'delivered' LIMIT 2";

con.query(query, (err, orders) => {
    if (err) throw err;
    
    if (orders.length === 0) {
        console.log('No delivered orders found to pay for');
        process.exit(0);
    }

    const payments = orders.map(o => [
        new Date().toISOString().slice(0, 19).replace('T', ' '),
        'InstaPay',
        o.total_amount,
        o.users_id,
        o.id
    ]);

    con.query('INSERT INTO payments (payment_date, payment_method, amount, user_id, orders_id) VALUES ?', [payments], (err2) => {
        if (err2) throw err2;
        console.log('Successfully added 2 payment records for delivered orders!');
        con.end();
    });
});
