const jwt = require("jsonwebtoken");
const cookie = require('cookie-parser');
const blacklistmodel = require('../model/blacklist.model')

async function authUser(req,res,next){
    const token = req.cookies.Token;

    if(!token){
        res.status(401).json({
            message : "Token not provided"
        })
    }

    const tokenIsBlacklist = await blacklistmodel.findOne({token});

    if(tokenIsBlacklist) {
        res.status(401).json({
            message : "Token is Invalid",
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECERET_KEY);

        req.user = decoded;

        next();
    } catch {
        res.status(401).json({
            message : "Invalid token"
        })
    }
}

module.exports = {authUser};