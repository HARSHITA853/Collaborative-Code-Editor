const express = require("express");
const router = express.Router();
const httpCodes = require("http-status-codes");

// models
const User = require("../models/User");
const token = require("jsonwebtoken");

// middleware
const fetchuser = require("../middleware/fetchuser");

// sign up the user
router.post("/adduser", async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const result = await User.create({ username, email, password });
    res.status(httpCodes.StatusCodes.CREATED).json({ result, success: true });
  } catch (err) {
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});

// login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!(await user.comparePassword(password))) {
      res
        .status(httpCodes.StatusCodes.BAD_REQUEST)
        .send({ success: false, err: "Invalid Credentials" });
    } else {
      const authtoken = await user.createToken();
      res
        .status(httpCodes.StatusCodes.OK)
        .json({ authtoken, success: true, username: user.username });
    }
  } catch (err) {
    res
      .status(httpCodes.StatusCodes.BAD_REQUEST)
      .json({ err: err.message, success: false });
  }
});

// Get datails of the user
router.get("/getuser", fetchuser, async (req, res) => {
  try {
    const _id = req.user.id;
    const user = await User.findById({ _id }).select("-password");
    res
      .status(203)
      .json({ msg: "valid user with its token", success: true, user });
  } catch (err) {
    res
      .status(400)
      .json({
        success: false,
        err: "please authenticate with valid auth token",
      });
  }
});

module.exports = router;
