const pool = require("../config/db");
const { hashPassword, comparePassword } = require("../utils/hash");
const { generateToken } = require("../utils/jwt");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await hashPassword(password);

  const result = await pool.query(
    "INSERT INTO users (name, email, password_hash) VALUES ($1,$2,$3) RETURNING *",
    [name, email, hashed]
  );

  res.json(result.rows[0]);
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const result = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );

  const user = result.rows[0];

  const valid = await comparePassword(password, user.password_hash);

  if (!valid) return res.status(400).json({ error: "Invalid password" });

  const token = generateToken(user);

  res.json({ token });
};