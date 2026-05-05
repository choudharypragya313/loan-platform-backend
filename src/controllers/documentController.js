const pool = require("../config/db");

exports.uploadDocument = async (req, res) => {
  try {
    const { applicationId } = req.body;

    const fileUrl = req.file.path; 

    const result = await pool.query(
      "INSERT INTO documents (application_id, file_url) VALUES ($1,$2) RETURNING *",
      [applicationId, fileUrl]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};