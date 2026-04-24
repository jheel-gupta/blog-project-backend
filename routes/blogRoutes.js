const express = require('express');
const blogController = require('../controllers/blogController.js');

const router = express.Router();

//blog routes
router.get('/', blogController.blog_index);

//create form!
router.get('/create',blogController.blog_create_get);

//POST BLOG METHOD (FROM CREATE.EJS)
router.post('/', blogController.blog_create_post);

//blog details using blog id
router.get('/:id', blogController.blog_details);

//DELETE BLOG
router.delete('/:id', blogController.blog_delete);

module.exports = router;
