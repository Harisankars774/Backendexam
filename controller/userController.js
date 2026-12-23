const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// REGISTER

exports.registerController = async (req, res, next) => {
    try {
        const { username, email, password } = req.body

        const existingUser = await users.findOne({ email })

        if (existingUser) {
            const error = new Error("User already exists")
            error.statusCode = 400
            throw error
        }

        const encryptedPassword = await bcrypt.hash(password, 10)

        const newUser = await users.create({
            username,
            email,
            password: encryptedPassword
        })

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                username: newUser.username,
                email: newUser.email
            } 
        })
    }      
    catch (error) {
        next(error)
    }
}


// LOGIN

exports.loginController = async (req, res, next) => {
    try {
        const { email, password } = req.body

        const existingUser = await users.findOne({ email })

        if (!existingUser) {
            const error = new Error("Invalid email or password")
            error.statusCode = 401
            throw error
        }

        const isMatch = await bcrypt.compare(password, existingUser.password)

        if (!isMatch) {
            const error = new Error("Invalid email or password")
            error.statusCode = 401
            throw error
        }

        const token = jwt.sign(
            { userId: existingUser._id },
            process.env.JWTSECRET
        )

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                username: existingUser.username,
                email: existingUser.email,
                token
            }
        })
    }
    catch (error) {
        next(error)
    }
}