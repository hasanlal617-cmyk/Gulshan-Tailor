import jwt from 'jsonwebtoken';

export const getJwtSecret = () =>
  process.env.JWT_SECRET || 'gulshan_tailor_dev_jwt_secret_key';

export const requireAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Authentication required.' });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired session token.' });
  }
};
