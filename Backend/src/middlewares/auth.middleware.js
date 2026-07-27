const jwt = require("jsonwebtoken")
const tokenBlackListModel = require("../models/blacklist.model")
const userModel = require("../models/user.model")

async function authMiddleware(req, res, next){
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if(!token) {
        return res.status(401).json({
            message: "Unauthorized access. Please login to continue.",
        })
    }

    const isBlacklisted = await tokenBlackListModel.findOne({ token })

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify the token using the secret key

        req.user = decoded;

        return next(); // Call the next middleware or route handler

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token. Please login again.",
        })
    }

}

module.exports = {
    authMiddleware
}