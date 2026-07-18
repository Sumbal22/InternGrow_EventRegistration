const nodemailer = require("nodemailer");

const sendEmail = async (to, name, qrCode) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: to,
      subject: "Event Registration Confirmation",

      html: `
        <h2>Hello ${name},</h2>

        <p>Your registration was successful. 🎉</p>

        <p>Please use the QR Code below for event check-in.</p>

        <img src="cid:qrcode" width="200" alt="QR Code"/>

        <br><br>

        <b>Thank you for registering!</b>
      `,

      attachments: [
        {
          filename: "QRCode.png",
          content: qrCode.replace(/^data:image\/png;base64,/, ""),
          encoding: "base64",
          cid: "qrcode",
        },
      ],
    };

    console.log("Sending email to:", to);

    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Email sent successfully!");
    console.log(info.response);

    return info;
  } catch (error) {
    console.error("❌ Email Error:", error);
    throw error;
  }
};

module.exports = sendEmail;