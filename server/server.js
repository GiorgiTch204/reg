// server/server.js

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ----------------- MySQL Connection -----------------
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',       
  database: 'registration'
});


db.connect(err => {
  if (err) throw err;
  console.log('Database connected!');
});

// ----------------- REGISTER -----------------
app.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, username, email, phone, password } = req.body;

    // Check if user already exists
    const [existing] = await db.promise().query(
      'SELECT * FROM Users WHERE Email = ? OR UserName = ?',
      [email, username]
    );

    if (existing.length) {
      return res.json({ success: false, error: 'Email or username already exists' });
    }

    // Hash password
    const hash = await bcrypt.hash(password, 10);

    // Insert new user
    const query = `
      INSERT INTO Users (UserName, Email, PasswordHash, FirstName, LastName, PhoneNumber)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    await db.promise().query(query, [username, email, hash, firstName, lastName, phone]);

    res.json({ success: true });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// ----------------- LOGIN -----------------
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({ success: false, error: 'Email and password required' });
    }

    // Find user by email
    const [rows] = await db.promise().query('SELECT * FROM Users WHERE Email = ?', [email]);
    if (!rows.length) return res.json({ success: false, error: 'Invalid credentials' });

    const user = rows[0];

    // Compare password
    const match = await bcrypt.compare(password, user.PasswordHash);
    if (!match) return res.json({ success: false, error: 'Invalid credentials' });

    // Return user info for frontend
    res.json({
      success: true,
      user: {
        id: user.UserID,
        username: user.UserName,
        email: user.Email,
        firstName: user.FirstName,
        lastName: user.LastName,
        phone: user.PhoneNumber
      }
    });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

// ----------------- Start server -----------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
