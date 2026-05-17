const mysql = require('mysql2');
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bakery shop'
});

const query = "SELECT id, role FROM users WHERE role NOT LIKE '%admin%'";

con.query(query, (err, users) => {
    if (err) throw err;
    
    const userIds = users.map(u => u.id);
    if (userIds.length === 0) {
        console.log('No non-admin users found');
        process.exit(0);
    }

    const reviews = [
        [5, 'Excellent service and very fresh bread!', userIds[0 % userIds.length]],
        [4, 'The croissants were delicious, highly recommend!', userIds[1 % userIds.length]],
        [5, 'Best bakery in the area. Very clean and professional.', userIds[2 % userIds.length]],
        [3, 'Good quality but the delivery took a bit longer than expected.', userIds[3 % userIds.length]],
        [5, 'Amazing cakes! My kids loved them.', userIds[4 % userIds.length]],
        [4, 'Fresh and tasty as always. Thank you!', userIds[5 % userIds.length]],
        [5, 'Great variety of pastries. The cinnamon rolls are a must-try!', userIds[6 % userIds.length]],
        [4, 'Nice packaging and the products arrived in perfect condition.', userIds[7 % userIds.length]]
    ];

    con.query('INSERT INTO reviews (rate, text, user_id) VALUES ?', [reviews], (err2) => {
        if (err2) throw err2;
        console.log('Successfully added 8 reviews from non-admin users!');
        con.end();
    });
});
