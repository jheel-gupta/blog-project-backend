const express = require('express');
const morgan = require('morgan'); //middleware provided by express itself
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes');
require('dotenv').config();
// express app
const app = express();

//connect to mongodb

console.log("ENV", process.env.dbURI);

mongoose.connect(process.env.dbURI)
    .then((result) => app.listen(3000)) //only listen for requests after the conncection to the database has been established!
    .catch((err) => console.log(err));

// register view engine
app.set('view engine', 'ejs');


//this will be used incase we store are ejs in a folder other than smth valled views, views is default
app.set('views','myviews')


//middleware & static files
app.use(express.static('./myviews/public')); //this means myviews/public -> / so its the ROOT! so itll be accessed as /styles.css in the header while linking :)
app.use(express.urlencoded({ extended: true})); //used for POST req so that data coming from FORM in create.ejs by post method to /blog is converted to READABLE DATA so that we can use it here in app.post as response!
app.use(morgan('dev'));

//routes
app.get('/', (req,res) => {
    res.redirect('/blogs');
})

app.get('/about', (req,res) => {
   res.render('about', {title: 'About'})
})

//blog routes
app.use('/blogs',blogRoutes);

//404 page (default)
//use function works for EVERY incoming request in case the code reaches this point and the code does not match any of the above cases
//should always be at the VERY bottom
app.use((req, res) => {
    res.render('404',{title: 'Error'})
})







