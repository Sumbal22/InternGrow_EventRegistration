const sendEmail = require("../utils/sendEmail");
const generateQR = require("../utils/qrGenerator");
const Registration = require("../models/Registration");
const Event = require("../models/Event");


// Register for Event
const registerEvent = async (req, res) => {
  try {
    const { name, email, eventId } = req.body;

    console.log("Email received:", email);

    // Check if event exists
    const existingEvent = await Event.findById(eventId);

    if (!existingEvent) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Generate QR Code
    const qrCode = await generateQR({
      name,
      email,
      eventId,
    });


    // Save Registration
    const registration = await Registration.create({
      name,
      email,
      event: eventId,
      qrCode,
    });


    console.log("Sending email to:", email);

    // Send Email
    await sendEmail(email, name, qrCode);

    console.log("✅ Email function completed");


    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: registration,
    });


  } catch (error) {
    console.error("FULL ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// Mock QR Check-in
const checkIn = async (req, res) => {
  try {
    const { registrationId } = req.body;


    const registration = await Registration.findById(registrationId);


    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }


    if (registration.checkedIn) {
      return res.status(400).json({
        success: false,
        message: "Attendee already checked in",
      });
    }


    registration.checkedIn = true;
    registration.checkedInAt = new Date();


    await registration.save();


    res.status(200).json({
      success: true,
      message: "Attendee checked in successfully",
      data: registration,
    });


  } catch (error) {
    console.error("CHECK-IN ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerEvent,
  checkIn,
};