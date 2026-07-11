const express = require('express');
const authRoutes = require('./routes/auth.routes');
const path = require('path');

const app = express();
//set the view to ejs
app.set('view engine', 'ejs');
//set the views directory
app.set('views', path.join(__dirname, 'views'));

//set static folder
app.use(express.static(path.join(__dirname, 'public')));
//body parser middleware
app.use(express.urlencoded({ extended: true }));

//use auth routes
app.use('/', authRoutes);

module.exports = app;