export const protect = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: 'Not authorized' });
};

// New middleware for roles
export const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: 'Not authorized' });

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access forbidden: insufficient role' });
    }

    next();
  };
};
