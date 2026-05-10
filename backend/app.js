const dotenv = require("dotenv")
dotenv.config();
const express = require("express")
const cors = require('cors')
const app = express()
const connectDb = require("./db/db.js")

connectDb();

app.use(cors()) // in production level in doman name is file in deployment time .

app.get("/", (req, res) => {
    res.send("Hello World!")
})


module.exports = app