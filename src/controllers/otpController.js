const { sendLoanStatusEmail } = require("../services/emailService");

// temporary store (for now)
let otpStore = {};

// 🔹 Send OTP
exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const { sendOtpEmail } = require("../services/emailService");

    const otp = Math.floor(100000 + Math.random() * 900000);

    // store OTP
    otpStore[email] = otp;

    // send email
    await sendOtpEmail(email, otp);

    res.json({ message: "OTP sent" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Verify OTP
exports.verifyOtp = (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] == otp) {
    delete otpStore[email];

    return res.json({ message: "Login successful" });
  }

  res.status(400).json({ error: "Invalid OTP" });
};