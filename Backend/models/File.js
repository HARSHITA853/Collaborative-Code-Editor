const mongoose = require("mongoose");

// schema
const fileSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: [true, "Please provide Filename"],
    },
    data: {
      type: String,
    },
    roomId: {
      type: String,
      unique: true,
      immutable: true,
      require: [true, "Please provide roomId"],
    },
    language:{
      type:String,
      require:true
    },
    recordedBy: {
      type: [mongoose.SchemaTypes.ObjectId],
      ref: "User",
      require: [true, "Please provide user"],
    },
    username:{
      type:String,
      require:true
    }
  },
  { timestamps: true }
);

// model
const File = new mongoose.model("File", fileSchema);
module.exports = File;
