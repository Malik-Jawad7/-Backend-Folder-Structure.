const express = require("express");
const postschema = require("./model/model");
const uploadFile = require("./Services/storage.services"); // ImageKit upload function
const multer = require("multer");

const app = express();
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post('/Khalid', upload.single("image"),async(req,res) =>{
 const adeel = await uploadFile(req.file.buffer,req.file.originalname)
 const danish = await postschema.create({
    name:req.body.name,
    image:adeel.url,
    caption:req.body.caption
 })
 res.status(201).json({
    message:"MALIK",
    data : danish
 })
})
app.get('/Jawad',async (req,res) => {
    const Hooo = await postschema.find()
        return res.status(200).json({
            message:"LOLOLO",
        Hooo
        })
    
})
module.exports = app;
