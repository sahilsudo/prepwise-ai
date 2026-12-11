const express = require('express');
const authcontroller = require('../controller/auth.controller')
const authmiddleware = require('../middleware/auth.middleware')

const authrouter = express.Router();


authrouter.post('/register', authcontroller.registerUser)
authrouter.post('/login', authcontroller.logginUser)
authrouter.post('/logout', authcontroller.logoutUser)
authrouter.get('/get-me', authmiddleware.authUser, authcontroller.getme)

module.exports = authrouter;