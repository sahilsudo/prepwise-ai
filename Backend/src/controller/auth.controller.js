// const express = require('express');
const usermodel = require('../model/user.model');
const blacklistTokenModel = require('../model/blacklist.model')
const bycrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookie = require('cookie-parser'); 


/**
* @name registerUserController
* @description register a new user, expects username, email and password in the requ
* @access Public
*/

async function registerUser(req,res) {

    const {username , email, password} = req.body;

    if( !username || !email || !password ) {
        return res.status(400).json({
            message : "please provide the username, email and password"
        })
    }

    const isAlreadyexists = await usermodel.findOne({
        $or : [
            {email},
            {username}
        ]
    })

    if(isAlreadyexists) {
        return res.status(400).json({
            message : "user already exists"
        })
    }

    const hash = await bycrypt.hash(password, 10);
    const user = await usermodel.create({
                        username,
                        email, 
                        password : hash
                    })

    const token = jwt.sign(
        {
            id : user._id,
            username : user.username
        }, 
        process.env.JWT_SECERET_KEY, 
        {expiresIn: "1d"}
    )

    res.cookie("Token", token);

    res.status(200).json({
        message: "done",
        user : {
            username : user.username,
            email : user.email,
            id : user._id
        }
    })
}

/**
* @name loginUserController
* @description login a user, expects email and password in the request body
* @access Public
*/  

async function logginUser(req, res) {
    const {username, email, password} = req.body;
    
    if( !(username || email) || !password) {
        return res.status(400).json({
            message : "Please enter the username/email and password"
        })
    }

    const user = await usermodel.findOne({
        $or : [
            {username},
            {email}
        ]
    })

    if(!user) {
        return res.status(404).json({
            message : "Please enter the username/email and password"
        })
    }


    const isvalidpassword = await bycrypt.compare(password, user.password);
    
    if(!isvalidpassword) {
        return res.status(404).json({
            message : "password is not valid"
        })
    }

    const token = jwt.sign
    (
        {
            username : user.username,
            id : user._id
        }, 
        process.env.JWT_SECERET_KEY,
        {expiresIn: "1d"}
    )

    res.cookie("Token", token)

    res.status(200).json({
        message : "loggin sucessfully",
        user : {
            username : user.username, 
            email : user.email,
            id : user._id
        }
    })

}

/**
* @name logoutUserController
* @description logout a user, expects token 
* @access Public
*/ 

async function logoutUser(req,res) {
    
    const token = req.cookies.Token;

    if(token) {
        await blacklistTokenModel.create({token})
    }
    
    res.clearCookie('Token') 
    
    res.status(200).json({
        message : "logout successfully"
    })
}

async function getme(req, res) {

    const user = await usermodel.findById(req.user.id)

    res.status(200).json({
        message : "User detail fetch successfully", 
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
        }
    })
}

module.exports = {registerUser, logginUser, logoutUser, getme};