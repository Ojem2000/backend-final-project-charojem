const jwt = require('jsonwebtoken');
const config = require('../config/default');
const logger = require('../utils/logger');

module.exports = function (req, res, next) {
  const header = req.header('Authorization') || req.headers['authorization'];
  const token = header && header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    logger.warn('Invalid token', err);
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
