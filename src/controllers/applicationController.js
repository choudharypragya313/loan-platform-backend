const pool = require("../config/db");

// Create loan application
exports.createApplication = async (req, res) => {
  try {
    const { amount, purpose } = req.body;
    const userId = req.user.id;

    const result = await pool.query(
      "INSERT INTO loan_applications (user_id, amount, purpose) VALUES ($1,$2,$3) RETURNING *",
      [userId, amount, purpose]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get user's applications
exports.getMyApplications = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      "SELECT * FROM loan_applications WHERE user_id=$1",
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};