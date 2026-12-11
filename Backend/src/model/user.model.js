const { default: mongoose } = require('mongoose');
const modgoose = require('mongoose');


const userSchema = {
    username : {
        type: String,
        unique: [true, 'username already exist'],
        required : true
    },

    email : {
        type: String,
        unique : [true, "email already exist with this email adress"],
        required: true
    },

    password: {
        type: String,
        required: true
    }
}

const userModel = mongoose.model('users', userSchema)

module.exports = userModel;