const mongoose = require('mongoose');

async function ConnectedtoDB() {

    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
    } catch (err) {
        console.log(err);
    }
}

module.exports = ConnectedtoDB;