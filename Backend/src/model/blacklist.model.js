const mongoose = require('mongoose');

const blacklistTokenSchema = new mongoose.Schema({
    token : {
        type: String,
        require: [true, "token is required to he added to the blacklist"]
    }
}, {
    timestamps: true
})

const blacklistTokenmodel = mongoose.model('blacklisttoken', blacklistTokenSchema)

module.exports = blacklistTokenmodel;