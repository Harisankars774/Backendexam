
const express = require('express')

const router = express.Router()

const {
    registerController,
    loginController
} = require('../controller/userController')

const {
    createBlogController,
    getAllBlogsController,
    updateBlogController,
    deleteBlogController,
    
} = require('../controller/blogController')

const authMiddleware = require('../middleware/authMiddleware')

// USER ROUTES

router.post('/user/register', registerController)

router.post('/user/login', loginController)


// BLOG ROUTES

router.post('/blogs', authMiddleware, createBlogController)

router.get('/blogs', getAllBlogsController)

router.put('/blogs/:id', authMiddleware, updateBlogController)

router.delete('/blogs/:id', authMiddleware, deleteBlogController)




module.exports = router
