const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            const error = new Error("Please login first")
            error.statusCode = 401
            throw error
        }

        const decoded = jwt.verify(token, process.env.JWTSECRET)

        req.userId = decoded.userId

        next()
    }
    catch (error) {
        error.statusCode = 401
        next(error)
    }
}

module.exports = authMiddleware