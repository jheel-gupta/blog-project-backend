const express = require('express');
const Blog = require('../models/blog.js');
const router = express.Router();

//blog routes
router.get('/', (req,res) => {
    Blog.find().sort({createdAt: -1})
        .then((result) => {
            res.render('index', {title: 'All Blogs', blogs: result})
        })
        .catch((err)=> {
            console.log(err);
        })
})

router.get('/create',(req,res) => {
    res.render('create', {title: 'Create a new Blog'});
})

//POST BLOG METHOD (FROM CREATE.EJS)
router.post('/', (req, res) => {
    const blog = new Blog(req.body); //req.body is used when data is coming from forms

    blog.save()
        .then((result) => {
            res.redirect('/blogs');
        })
        .catch((err) => {
            console.log(err);
        })
})

//blog details using blog id
router.get('/:id', (req,res) => { //gotta use :id if we are looking for route parameter, cant use only id
    const id = req.params.id; //obtaining data (id) from url
    Blog.findById(id)
        .then(result => {
            res.render('details', { title: 'Blog Details', blog: result})
        })
        .catch((err) => {
            console.log(err);
        })
})

//DELETE BLOG
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    Blog.findByIdAndDelete(id)
        .then(result => {
            res.json({redirect: '/blogs'})
        })
        .catch(err => {
            console.log(err);
        })
})

module.exports = router;
