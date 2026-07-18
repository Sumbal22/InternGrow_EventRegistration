const dotenv = require("dotenv");
dotenv.config();

console.log("File started");
console.log("EMAIL_USER:", process.env.EMAIL_USER);

const express = require("express");
const connectDB = require("./config/db");

const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");

connectDB();

const app = express();

app.use(express.json());

// Routes
app.use("/events", eventRoutes);
app.use("/register", registrationRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("🎉 Event Registration API is Running...");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server started");
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});