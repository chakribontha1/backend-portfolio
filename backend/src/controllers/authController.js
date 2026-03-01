/**
 * portfolio-backend/src/controllers/authController.js
 *
 * Simple admin authentication using a pre-configured password hash.
 * No user DB table needed — single admin account via env vars.
 */

const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');

// ─── POST /api/admin/login ────────────────────────────────────────────────────
// Body: { password: "admin_password" }
// Returns a signed JWT on success
const adminLogin = async (req, res, next) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ success: false, message: 'Password is required' });
    }

    // Compare against bcrypt hash stored in env (generate with: bcrypt.hashSync("yourpass", 12))
    const hash = process.env.ADMIN_PASSWORD_HASH;
    if (!hash) {
      return res.status(503).json({ success: false, message: 'Admin not configured' });
    }

    const isMatch = await bcrypt.compare(password, hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(200).json({
      success: true,
      token,
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { adminLogin };
