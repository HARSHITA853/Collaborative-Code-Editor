const mongoose = require('mongoose');
require('dotenv').config()
mongoose.connect("mongodb+srv://chaitanyghadigaonkar28:chinmay28@cluster0.vw5r0qo.mongodb.net/miniproject?retryWrites=true&w=majority").then(()=>{
    console.log("connected to mongodb atlas");
}).catch((e)=>{
    console.log(e)
})
