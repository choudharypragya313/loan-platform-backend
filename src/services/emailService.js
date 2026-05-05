const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

const sendLoanStatusEmail = async (to, status) => {
  await transporter.sendMail({
    to,
    subject: "Loan Status Update",
    text: `Your loan has been ${status}`,
  });
};

module.exports = { sendLoanStatusEmail };

const sendOtpEmail = async (to, otp) => {
  await transporter.sendMail({
    to,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}`,
  });
};

module.exports = { sendLoanStatusEmail, sendOtpEmail };