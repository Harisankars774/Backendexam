const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema({
    title: String,
    description: String,
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'
    },
    comments: [
        {
            userId: mongoose.Schema.Types.ObjectId,
            comment: String
        }
    ]
})

const blogs = mongoose.model('blogs', blogSchema)

module.exports = blogs