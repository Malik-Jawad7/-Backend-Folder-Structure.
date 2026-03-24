const mongoose = require('mongoose')

async function connectDB() {
    await mongoose.connect("mongodb+srv://khalid:khalid123@cluster0.e6gmkpo.mongodb.net/Project-2")
    console.log("Mongodb Connected")
}

module.exports = connectDB;