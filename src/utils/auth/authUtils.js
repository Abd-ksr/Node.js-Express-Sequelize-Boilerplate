require("dotenv").config();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { SESSION_EXPIRY } = require("../../constants/configConstants");

const generateHashedPassword = async (password) =>{
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
}

const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
}

const generateAccessToken = (user) => {    
    return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: SESSION_EXPIRY });
}

module.exports = {
    generateHashedPassword,
    comparePassword,
    generateAccessToken
}