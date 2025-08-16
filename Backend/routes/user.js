const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// User Schema
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
  },
});

// 🔹 Hash password before saving
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // Only hash if changed
  try {
    this.password = await bcrypt.hash(this.password, 10); // saltRounds = 10
    next();
  } catch (err) {
    next(err);
  }
});

// 🔹 Compare password
UserSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// 🔹 Generate JWT token
UserSchema.methods.createToken = function () {
  return jwt.sign(
    { id: this._id },
    process.env.JWT_SECRET || "secretkey", // fallback secret
    { expiresIn: "1h" } // token valid for 1 hour
  );
};

module.exports = mongoose.model("User", UserSchema);
