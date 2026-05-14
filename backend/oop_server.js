const mysql = require('mysql2'); //Database functionality
const express = require('express'); //express is a web framework for Node.js
const bodyParser = require('body-parser');
const PORT= process.env.PORT || 5000; //Server Listening Port
const app = express(); // create app from express object
const cors = require('cors'); // Add at the top with other requires
require('dotenv').config();

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3000,http://localhost:3001')
  .split(',')
  .map((origin) => origin.trim().replace(/\r/g, ''))
  .filter(Boolean);

// Always ensure the frontend origin is allowed
if (!allowedOrigins.includes('http://localhost:3001')) {
  allowedOrigins.push('http://localhost:3001');
}



app.use(bodyParser.json()); // for parsing application/json
app.use(bodyParser.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded


app.use(cors({
  origin(origin, callback) {
    // Allow browserless tools and explicitly configured frontend origins.
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

const usersRouter = require('./api/users/users.services');
const productsRouter = require('./api/products/products.services');
const reviewsRouter = require('./api/reviews/reviews.services');
const paymentsRouter = require('./api/payment/payments.services');
const ordersRouter = require('./api/orders/orders.services');
const deliveryRouter = require('./api/delivery/delivery.services');

app.use('/api/users',usersRouter);
app.use('/api/products',productsRouter);
app.use('/api/reviews',reviewsRouter);
app.use('/api/payments',paymentsRouter);
app.use('/api/orders',ordersRouter);
app.use('/api/delivery',deliveryRouter);


app.use(express.json());

global.con = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

con.connect(function(err) {
  if (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }
  console.log('Connected to database');
});

app.get('/',(req,res)=>{
console.log (`Incoming Request http://localhost:${PORT}`)
res.status(200).send("<H1>Welcome TO Node.js Server</H1>")
});
app.listen(PORT,
()=> console.log (`your server is up and run on http://localhost:${PORT}`)
);
