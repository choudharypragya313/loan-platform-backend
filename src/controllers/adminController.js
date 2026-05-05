const pool = require("../config/db");
const { sendLoanStatusEmail } = require("../services/emailService");

// Get all applications
exports.getAllApplications = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM loan_applications");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update status
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await pool.query(
      "UPDATE loan_applications SET status=$1 WHERE id=$2 RETURNING *",
      [status, id]
    );

    const application = result.rows[0];

    //  Get user email
    const userResult = await pool.query(
      "SELECT email FROM users WHERE id=$1",
      [application.user_id]
    );

    const userEmail = userResult.rows[0].email;

    //  Send email
    await sendLoanStatusEmail(userEmail, status);

    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};