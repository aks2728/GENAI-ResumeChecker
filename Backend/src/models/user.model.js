const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username : {
        type: String,
        unique: [true, "username already taken"],
        match: [ /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please fill a valid email address" ],
        required: true
    },
    email: {
        type: String,
        unique: [true, "Account already exists with this email address"],
        required: true
    },
    password: {
        type: String,
        required: true
    }

})

const userModel = mongoose.model("users", userSchema);

module.exports = userModel