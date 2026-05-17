const mysql = require('mysql2');
const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'bakery shop'
});

const products = [
    ['Chocolate Fudge Cake', 'Cakes', 450],
    ['Red Velvet Slice', 'Cakes', 120],
    ['Baguette', 'Bread', 25],
    ['Whole Wheat Loaf', 'Bread', 40],
    ['Butter Croissant', 'Pastries', 35],
    ['Cinnamon Roll', 'Pastries', 45],
    ['Chocolate Chip Cookies', 'Cookies', 20],
    ['Oatmeal Raisin Cookie', 'Cookies', 18],
    ['Fresh Orange Juice', 'Beverages', 50],
    ['Iced Latte', 'Beverages', 65],
    ['Fruit Tart', 'Other', 85]
];

con.query('INSERT INTO products (name, category, price) VALUES ?', [products], (err, res) => {
    if (err) {
        console.error(err);
        process.exit(1);
    }
    console.log('Successfully added 11 products!');
    con.end();
});
