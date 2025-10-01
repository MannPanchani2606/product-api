/**
 * Middleware for role-based authorization
 * - Checks if the logged-in user has the required role(s) to access a route
 * - Should be used after authentication middleware (req.user must be set)
 *
 * Usage Example:
 *   app.get('/admin', authenticate, authorizeRoles('admin'), (req, res) => {...});
 */
const authorizeRoles =
  (
    ...allowedRoles // Accepts multiple roles (e.g., 'admin', 'manager')
  ) =>
  (req, res, next) => {
    // Extract role of currently authenticated user
    const userRole = req.user?.role;

    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    // Check if user's role is in the list of allowed roles
    const isAuthorized = allowedRoles.includes(userRole);

    if (!isAuthorized) {
      return res.status(403).json({ message: 'Forbidden: insufficient role' });
    }

    next();
  };

export default authorizeRoles;
