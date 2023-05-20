const mongoose = require("mongoose");
const validator = require("validator");

const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken')
// schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      minLength: 5,
      require: [true, "Please provide username"],
    },
    email: {
      type: String,
      unique: true,
      validator(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Email not valid");
        }
      },
      require: [true, "Please provide email"],
    },
    password: {
      type: String,
      minLength: 8,
      require: true,
    },
  },
  { timestamps: true }
);

// creating hash pasword
userSchema.pre("save", async function () {
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// model

// Instance methods
// comparing hash passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  const isMatch = bcrypt.compare(enteredPassword, this.password);
  return isMatch;
};

// creating authtoken
userSchema.methods.createToken = async function(){
      return jwt.sign({id:this._id},process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_LIFETIME
      });
}

const User = new mongoose.model("User", userSchema);

module.exports = User;
