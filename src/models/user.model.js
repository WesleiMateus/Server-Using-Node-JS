const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  passwd: {
    type: String,
    required: true,
    minlengh: 9,
  },
});

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
