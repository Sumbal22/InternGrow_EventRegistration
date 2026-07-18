const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event",
    required: true,
  },

  qrCode: {
    type: String,
    required: true,
  },

  checkedIn: {
    type: Boolean,
    default: false,
  },

  checkedInAt: {
    type: Date,
    default: null,
  },

  registeredAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Registration", registrationSchema);