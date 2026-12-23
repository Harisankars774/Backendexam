const blogs = require('../models/blogModel')

// CREATE BLOG

exports.createBlogController = async (req, res, next) => {
    try {
        const { title, description } = req.body

        const newBlog = await blogs.create({
            title,
            description,
            userId: req.userId
        })

        res.status(201).json({
            success: true,
            message: "Blog created successfully",
            data: newBlog
        })
    }
    catch (error) {
        next(error)
    }
}  


// GET ALL BLOGS

exports.getAllBlogsController = async (req, res, next) => {
    try {
        const allBlogs = await blogs.find()

        res.status(200).json({
            success: true,
            message: "Blogs fetched successfully",
            data: allBlogs
        })
    }
    catch (error) {
        next(error)
    }
}


// UPDATE BLOG

exports.updateBlogController = async (req, res, next) => {
    try {
        const id = req.params.id
        const { title, description } = req.body

        const blog = await blogs.findById(id)

        if (!blog) {
            const error = new Error("Blog not found")
            error.statusCode = 404
            throw error
        }

        if (blog.userId.toString() != req.userId) {
            const error = new Error("Not authorized")
            error.statusCode = 403
            throw error
        }

        blog.title = title
        blog.description = description

        await blog.save()

        res.status(200).json({
            success: true,
            message: "Blog updated successfully",
            data: blog
        })
    }
    catch (error) {
        next(error)
    }
}


// DELETE BLOG

exports.deleteBlogController = async (req, res, next) => {
    try {
        const id = req.params.id

        const blog = await blogs.findById(id)

        if (!blog) {
            const error = new Error("Blog not found")
            error.statusCode = 404
            throw error
        }

        if (blog.userId.toString() != req.userId) {
            const error = new Error("Not authorized")
            error.statusCode = 403
            throw error
        }

        await blog.deleteOne()

        res.status(200).json({
            success: true,
            message: "Blog deleted successfully",
            data: null
        })
    }
    catch (error) {
        next(error)
    }
}


