const express = require("express");
const router = express.Router();

const {
  registerEvent,
  checkIn,
} = require("../controllers/registrationController");


// Register for Event
router.post("/", registerEvent);


// QR Check-in route
router.post("/checkin", checkIn);


module.exports = router;