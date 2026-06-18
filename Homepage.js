const express = require('express');
const mysql = require('mysql');
const dotenv = require('dotenv');
const path = require('path');
const cookieParser = require('cookie-parser');

dotenv.config({path:'.env'})

const app = express();

const db = mysql.createConnection({
    host : process.env.DATABASE_HOST,
    user : process.env.DATABASE_USER,
    password : process.env.DATABASE_PASSWORD,
    database : process.env.DATABASE
});

db.connect((error) => {
    if (error) {
        console.log(error);
    }
    
    else {
        console.log('mySQL Connection Established');
    }
});

app.set('views', path.join(__dirname, 'views'));
const publicDirectory = path.join(__dirname, './public');
app.use(express.static(publicDirectory));
app.set('view engine','hbs');
app.use(express.json());
app.use(express.urlencoded({extended : true }));
app.use(cookieParser());

app.use('/',require('./routes/pages'));
app.use('/auth',require('./routes/auth'));

app.listen(3000,() => {
    console.log("Server Started at Port 3000");
});

