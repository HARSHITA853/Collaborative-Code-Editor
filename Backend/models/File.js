const mongoose = require('mongoose');
const validator = require('validator');
// schema
const fileSchema = new mongoose.Schema({
    filename: {
        type: String,
        required: true
    },
    data:{
        type:String,
    },
    roomId:{
        type:String,
        require:true,
        unique:true,
        immutable:true
    },
    // role:{
    //     type:String,
    //     enum: ["Editor", "Viewer"],
    //     default: "Viewer"
    // },
    createdAt:{
        type:Date,
        default:Date.now,
        immutable:true
    },
    updatedAt:{
        type:Date,
        default: Date.now
    },
    recordedBy:{
        type:[mongoose.SchemaTypes.ObjectId],
        ref:"User"
    }
});

// model
const File = new mongoose.model("File",fileSchema);
module.exports = File;