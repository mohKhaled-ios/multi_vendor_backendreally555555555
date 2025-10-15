const jwt = require('jsonwebtoken');
const User = require('../models/user.js');
const JWT_SECRET = 'mySecretKey'; // يفضل حطه في .env

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer '))
      return res.status(401).json({ msg: 'Unauthorized' });

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ msg: 'Invalid token user' });

    req.user = user; // نضع المستخدم في الريكويست
    next();
  } catch (e) {
    return res.status(401).json({ msg: 'Token is invalid or expired', error: e.message });
  }
};

module.exports = authMiddleware;
