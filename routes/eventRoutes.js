console.log("Registration Routes Loaded");
const express = require("express");
const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController");

router.delete("/:id", deleteEvent);

router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);
router.post("/", createEvent);
router.put("/:id", updateEvent);

module.exports = router;