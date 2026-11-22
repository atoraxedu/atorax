const jwt = require("jsonwebtoken");

const verifyAdminCookie = (req, res, next) => {
  let token = req.cookies?.adminToken;

  if (!token && req.headers.authorization) {
    const auth = req.headers.authorization;
    if (auth.startsWith("Bearer ")) {
      token = auth.slice(7).trim();
    } else {
      token = auth.trim();
    }
  }

  if (!token && req.headers["x-admin-token"]) {
    token = req.headers["x-admin-token"];
  }

  if (!token || token === "null" || token === "undefined") {
    return res.status(401).json({ message: "Unauthorized: No token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

module.exports = verifyAdminCookie;
