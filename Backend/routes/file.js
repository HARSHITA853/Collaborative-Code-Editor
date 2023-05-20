const express = require("express");
const filesRouter = express.Router();
const jwt = require("jsonwebtoken");
// middleware
const fetchuser = require("../middleware/fetchuser");
// models
const File = require("../models/File");

const httpCodes = require("http-status-codes");

// routes
filesRouter.get("/", fetchuser, async (req, res) => {
  try {
    const _id = req.user.id;
    const files = await File.find({ recordedBy: _id }).sort({
      updatedAt: "desc",
    });
    res.status(httpCodes.StatusCodes.OK).json({ files, success: true });
  } catch (err) {
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});

// get file data
filesRouter.get("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    const file = await File.findOne({ roomId });
    if (file === null) {
      return res
        .status(httpCodes.StatusCodes.BAD_REQUEST)
        .json({ success: false, err: "File not found" });
    }
    res.status(httpCodes.StatusCodes.OK).json({ success: true, file: file });
  } catch (err) {
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});

// create file
filesRouter.post("/", fetchuser, async (req, res) => {
  try {
    const _id = req.user.id;
    const { filename, data, roomId, language, username } = req.body;
    const isExist = await File.findOne({ roomId });
    if (isExist === null) {
      let file = await File.create({
        filename,
        data,
        roomId,
        language,
        username,
        recordedBy: _id,
      });
      res.status(httpCodes.StatusCodes.OK).json({ file, success: true });
    } else {
      res.status(httpCodes.StatusCodes.BAD_REQUEST).json({
        err: "room id already exist please change the room id",
        success: false,
      });
    }
  } catch (err) {
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});
// update
filesRouter.put("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    let file = await File.findOne({ roomId });
    if (file === null) {
      return res
        .status(httpCodes.StatusCodes.BAD_REQUEST)
        .json({ err: "file does not exists", success: false });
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
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});

// delete
filesRouter.delete("/:roomId", async (req, res) => {
  try {
    const roomId = req.params.roomId;
    let file = await File.findOne({ roomId });
    if (file === null) {
      return res
        .status(httpCodes.StatusCodes.BAD_REQUEST)
        .json({ err: "file does not exists", success: false });
    }
    file = await File.findOneAndDelete({ roomId }, { new: true });
    res.status(httpCodes.StatusCodes.OK).json({ file, success: true });
  } catch (err) {
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});


// route for the updating the file after some time

filesRouter.post("/save/:roomId", async (req, res) => {
  const roomId = req.params.roomId;
  const { filename, data, language, username } = req.body;
  try {
    let file = await File.findOne({ roomId })
    if (file === null) {
      const token = req.header("authtoken");
      try {
        const jwtData = jwt.verify(token,process.env.JWT_SECRET);
        const _id = jwtData.id;
        const result = await File.create({
          filename,
          data:data,
          roomId,
          language,
          username,
          recordedBy: _id,
        });
        console.log("File is creating")
        res.status(httpCodes.StatusCodes.OK).json({ result, success: true });
      } catch (err) {
        res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
      }    
    } 
    else {
      const updateDetails = { filename, data, language };
      const result = await File.findOneAndUpdate(
        { roomId: roomId },
        { $set: updateDetails },
        { new: true }
      );
      console.log("file is updating")
      res.status(httpCodes.StatusCodes.OK).json({ result, success: true });
    }
  } catch (err) {
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});

module.exports = filesRouter;
