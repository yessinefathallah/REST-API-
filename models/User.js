const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },          // user's full name
    email: { type: String, required: true, unique: true }, // must be unique
    age: { type: Number },                           // optional age
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);
module.exports = mongoose.model("User", userSchema);