const mongoose = require("mongoose")
const Schema = new mongoose.Schema({
    name: String,
    image: String,
    caption: String,
})
const postschema = mongoose.model("Murshid", Schema)
module.exports = postschema
