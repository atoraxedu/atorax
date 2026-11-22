const jwt = require("jsonwebtoken");

/**
 * Middleware to verify EITHER an admin session (via cookie, header, or x-admin-token)
 * OR a staff/user session (via Authorization header).
 */
const verifyAnyAuth = (req, res, next) => {
  let adminToken = req.cookies?.adminToken;
  let authHeader = req.headers.authorization;
  let customAdminToken = req.headers["x-admin-token"];

  // 1. Try Admin Cookie or Header token first
  const candidateAdmin = adminToken || customAdminToken;
  if (candidateAdmin && candidateAdmin !== "null" && candidateAdmin !== "undefined") {
    try {
      const decoded = jwt.verify(candidateAdmin, process.env.JWT_SECRET);
      req.admin = decoded;
      req.user = decoded; // Support shared usage
      return next();
    } catch (error) {
      // Continue to check other tokens
    }
  }

  // 2. Try Authorization Header (Admin, BDA, AdvTeam, Operation, Users)
  if (authHeader && authHeader !== "null" && authHeader !== "undefined") {
    let token = authHeader;
    if (token.startsWith("Bearer ")) {
      token = token.slice(7).trim();
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      req.admin = decoded;
      return next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  }

  // 3. No valid authentication found
  return res.status(403).json({ message: "Unauthorized: Access denied" });
};

module.exports = verifyAnyAuth;
