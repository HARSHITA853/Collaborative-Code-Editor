const express = require("express");
const filesRouter = express.Router();
// middleware
const fetchuser = require("../middleware/fetchuser");
// models
const File = require("../models/File");

const httpCodes = require("http-status-codes");

// routes
filesRouter.get("/", fetchuser, async (req, res) => {
  try {
    const _id = req.user.id;
    const files = await File.find({ recordedBy: _id });
    res.status(httpCodes.StatusCodes.OK).json({ files, success: true });
  } catch (err) {
    res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ err:err.message, success: false });
  }
});



// get file data
filesRouter.get("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    const file = await File.findOne({ roomId });
    if (file === null) {
      return res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ success: false, err: "File not found" });
      
    }
    res.status(httpCodes.StatusCodes.OK).json({ success: true, file: file });
  } catch (err) {
    res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ err:err.message, success: false });
  }
});

// create file
filesRouter.post("/", fetchuser, async (req, res) => {
  try {
    const _id = req.user.id;
    const { filename, data, roomId } = req.body;
    const isExist = await File.findOne({ roomId });
    if (isExist === null) {
      let file = await File.create({ filename, data, roomId, recordedBy: _id });
      res.status(httpCodes.StatusCodes.OK).json({ file, success: true });
    } else {
      res
        .status(httpCodes.StatusCodes.BAD_REQUEST)
        .json({
          err: "room id already exist please change the room id",
          success: false,
        });
    }
  } catch (err) {
    res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ err:err.message, success: false });
  }
});
// update
filesRouter.put("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    let file = await File.findOne({ roomId });
    if (file === null) {
      return res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ err: "file does not exists", success: false });
    }
    const { filename, data } = req.body;
    const updateDetails = { filename, data };
    file = await File.findOneAndUpdate(
      { _id: file._id },
      { $set: updateDetails },
      { new: true }
    );
    res.status(httpCodes.StatusCodes.OK).json({ file, success: true });
  } catch (err) {
    res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ err:err.message, success: false });
  }
});

// delete
filesRouter.delete("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    let file = await File.findOne({ roomId});
    if (file === null) {
      return res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ err: "file does not exists", success: false });
    }
    file = await File.findOneAndDelete({ roomId }, { new: true });
    res.status(httpCodes.StatusCodes.OK).json({ file, success: true });
  } catch (err) {
    res.status(httpCodes.StatusCodes.BAD_REQUEST).json({ err:err.message, success: false });
  }
});


module.exports = filesRouter;

// filesRouter.get("/:fileId",fetchuser,async(req,res)=>{
//     try {
//         const _id = req.params.fileId;
//         const files = await File.findById({_id})
//         res.status(203).json({files,success:true});

//     } catch (err) {
//         res.status(404).json({err:err.message,success:false})
//     }

// })

// adding the participent in room
// filesRouter.put("/add/:fileId", async (req, res) => {
//   try {
//     const fileId = req.params.fileId;
//     let file = await File.findById({ _id: fileId });
//     if (!file) {
//       res.status(404).json({ err: "file does not exists" });
//     } else {
//       const { userId } = req.body;
//       const update = mongoose.Types.ObjectId(userId);
//       file = await File.findOneAndUpdate(
//         { _id: fileId },
//         { $push: { recordedBy: recordedBy.push(update) } },
//         { new: true }
//       );
//       console.log(file);
//       res.status(203).json({ file });
//     }
//   } catch (err) {
//     res.status(404).json({ err:err.message });
//   }
// });