# Event Registration Engine with QR Code Tickets

## Overview

This project is a backend-based Event Registration Engine developed as part of the InternGrow Backend Development Internship.

The application allows organizers to create events and attendees to register for them. After successful registration, a unique QR code is generated and sent via email. The QR code is then used for mock event check-ins.

---

## Features

### Event Management
- Create Event
- Get All Events
- Get Single Event
- Update Event
- Delete Event

### Registration System
- Register attendees for an event
- Store attendee details in MongoDB
- Generate unique QR code

### Email Notification
- Send confirmation email
- Attach QR Code ticket

### Mock Check-in
- Verify attendee registration
- Mark attendee as checked in
- Save check-in time

---

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Nodemailer
- QRCode
- dotenv
- Postman
- Git
- GitHub

---

## 📂 Project Structure

```
InternGrow_EventRegistration/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── eventController.js
│   └── registrationController.js
│
├── models/
│   ├── Event.js
│   └── Registration.js
│
├── routes/
│   ├── eventRoutes.js
│   └── registrationRoutes.js
│
├── utils/
│   ├── qrGenerator.js
│   └── sendEmail.js
│
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

---

## API Endpoints

### Event APIs

| Method | Endpoint |
|--------|----------|
| POST | /events |
| GET | /events |
| GET | /events/:id |
| PUT | /events/:id |
| DELETE | /events/:id |

### Registration APIs

| Method | Endpoint |
|--------|----------|
| POST | /register |
| POST | /register/checkin |

---

## ⚙️ Installation

### Clone the repository

```bash
git clone <https://github.com/Sumbal22/InternGrow_EventRegistration>
```

### Install dependencies

```bash
npm install
```

### Create a `.env` file

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Run the server

```bash
node index.js
```

---

## Project Workflow

1. Create an Event
2. Register for an Event
3. Generate QR Code
4. Send Confirmation Email
5. Perform Mock Event Check-in

---


## Developer

**Sumbal Farhad**

Backend Development Intern @InternGrow
Email: [sumbalkhaan314@gmail.com]

LinkedIn: [www.linkedin.com/in/sumbal-farhad-288039307] 