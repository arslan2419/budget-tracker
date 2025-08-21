const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  id: { type: String, unique: true, index: true, auto: true },
  username: { type: String, required: true },
  password: { type: String, required: true },
  refreshToken: { type: String, required: false },
  createdAt: { type: Date, required: false },
  updatedAt: { type: Date, required: false },
});

module.exports = mongoose.model("User", userSchema);
