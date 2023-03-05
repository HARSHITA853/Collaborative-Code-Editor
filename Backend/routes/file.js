const express = require("express");
const fetchuser = require("../middleware/fetchuser");
const File = require("../models/File");

const filesRouter = express.Router();

filesRouter.get("/", fetchuser, async (req, res) => {
  try {
    const _id = req.user.id;
    const files = await File.find({ recordedBy: _id });
    res.status(203).json({ files, success: true });
  } catch (err) {
    res.status(404).json({ err, success: false });
  }
});

// get file data
filesRouter.get("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    const file = await File.findOne({ roomId });
    if (file === null) {
      res.status(400).json({ success: false, err: "File not found" });
      return;
    }
    res.status(203).json({ success: true, file: file });
  } catch (err) {
    res.status(404).json({ err, success: false });
  }
});

filesRouter.post("/", fetchuser, async (req, res) => {
  try {
    const _id = req.user.id;
    const { filename, data, roomId } = req.body;
    const isExist = await File.findOne({ roomId });
    if (isExist === null) {
      let file = new File({ filename, data, roomId, recordedBy: _id });
      file = await file.save();
      res.status(203).json({ file, success: true });
    } else {
      res
        .status(404)
        .json({
          err: "room id already exist please change the room id",
          success: false,
        });
    }
  } catch (err) {
    res.status(404).json({ err, success: false });
  }
});

filesRouter.put("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    let file = await File.findOne({ roomId });
    if (file === null) {
      res.status(404).json({ err: "file does not exists", success: false });
      return;
    }
    const { filename, data } = req.body;
    const updateDetails = { filename, data };
    file = await File.findOneAndUpdate(
      { _id: _id },
      { $set: updateDetails },
      { new: true }
    );
    res.status(203).json({ file, success: true });
  } catch (err) {
    res.status(404).json({ err, success: false });
  }
});

filesRouter.delete("/:fileId", async (req, res) => {
  try {
    const _id = req.params.fileId;
    let file = await File.find({ _id });
    if (!file) {
      res.status(404).json({ err: "file does not exists", success: false });
      return;
    }
    file = await File.findOneAndDelete({ _id }, { new: true });
    res.status(203).json({ file, success: true });
  } catch (err) {
    res.status(404).json({ err, success: false });
  }
});

// adding the participent in room
filesRouter.put("/add/:fileId", async (req, res) => {
  try {
    const fileId = req.params.fileId;
    // const upadatedBy = req.user.id;
    let file = await File.findById({ _id: fileId });
    if (!file) {
      res.status(404).json({ err: "file does not exists" });
    } else {
      const { userId } = req.body;
      const update = mongoose.Types.ObjectId(userId);
      file = await File.findOneAndUpdate(
        { _id: fileId },
        { $push: { recordedBy: recordedBy.push(update) } },
        { new: true }
      );
      console.log(file);
      res.status(203).json({ file });
    }
  } catch (err) {
    res.status(404).json({ err });
  }
});

module.exports = filesRouter;

// filesRouter.get("/:fileId",fetchuser,async(req,res)=>{
//     try {
//         const _id = req.params.fileId;
//         const files = await File.findById({_id})
//         res.status(203).json({files,success:true});

//     } catch (err) {
//         res.status(404).json({err,success:false})
//     }

// })
