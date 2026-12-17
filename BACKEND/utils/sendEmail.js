import nodemailer from "nodemailer";
import dotenv from "dotenv"
dotenv.config();

const sendEmail = async (to, subject, text) => {
  try {
    const emailUser = process.env.EMAIL_USER || process.env.Email_USER;
    const emailPassword = process.env.EMAIL_PASS || process.env.Email_PASSWORD;
    if (!emailUser || !emailPassword) {
      throw new Error("Email credentials are not configured");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail", 
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
    });

    const mailOptions = {
      from: emailUser,
      to,
      subject,
      text,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Email could not be sent");
  }
};

export default sendEmail;