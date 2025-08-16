const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGO_URI;  
mongoose.connect(MONGODB_URI).then(() => {
    console.log("connected to mongodb atlas");
}).catch((e) => {
    console.log(e);
});
