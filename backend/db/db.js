const mongoose = require("mongoose");


const connectToDb = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECT)
        console.log("connnect to DB")
    } catch (error) {
        console.error(error)
    }
}

module.exports = connectToDb;