const mongoose = require('mongoose');
require('dotenv').config()
mongoose.connect("mongodb://localhost:27017/Collaborative_Code_Editor").then(()=>{
    console.log("connected to mongodb atlas");
}).catch((e)=>{
    console.log(e)
})
