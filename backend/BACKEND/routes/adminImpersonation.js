const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const verifyAdminCookie = require("../middleware/verifyAdminCookie");

// Models
const BDA = require("../models/CreateBDA");
const Operation = require("../models/CreateOperation");
const AdvOperation = require("../models/CreateAdvOperation");
const AdvTeam = require("../models/CreateAdvTeam");
const MarketingTeam = require("../models/CreateMarketing");

/**
 * @route   POST /api/admin/impersonate
 * @desc    Allow Admin to log in as any staff member without OTP
 * @access  Private (Admin Only)
 */
router.post("/impersonate", verifyAdminCookie, async (req, res) => {
  const { userId, role } = req.body;

  if (!userId || !role) {
    return res.status(400).json({ message: "UserId and role are required" });
  }

  try {
    let user = null;
    let tokenPayload = {};
    const normalizedRole = (role || "").toUpperCase();

    // 1. Target candidate model based on role hint
    if (normalizedRole === "OPERATION") {
      user = await Operation.findById(userId);
    } else if (normalizedRole.includes("ADV_OPERATION") || normalizedRole.includes("ADV OPERATION")) {
      user = await AdvOperation.findById(userId);
    } else if (normalizedRole.includes("MARKETING")) {
      user = await MarketingTeam.findById(userId);
    } else if (
      normalizedRole.includes("ADV") || 
      normalizedRole.includes("SPECIALIST") || 
      normalizedRole.includes("SALES")
    ) {
      user = await AdvTeam.findById(userId);
    } else if (normalizedRole.includes("BDA")) {
      user = await BDA.findById(userId);
    }

    // 2. Robust Fallback: If not found, check all staff collections by userId
    if (!user) {
      user = await AdvTeam.findById(userId)
        || await Operation.findById(userId)
        || await AdvOperation.findById(userId)
        || await BDA.findById(userId)
        || await MarketingTeam.findById(userId);
    }

    if (!user) {
      return res.status(404).json({ message: "Staff member not found" });
    }

    tokenPayload = { id: user._id, email: user.email };

    if (user.status === "Inactive") {
      return res.status(403).json({ message: "Cannot impersonate an inactive account" });
    }

    // Generate JWT token for the target user (Longer expiry for convenience)
    const token = jwt.sign(
      tokenPayload,
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    // Prepare response data consistent with what the frontend expects for each role
    const effectiveRole = user.designation || role || "Staff";
    const responseData = {
      token,
      message: "Impersonation successful",
      _id: user._id,
      userId: user._id,
      bdaId: user._id,
      bdaName: user.fullname,
      operationName: user.fullname,
      fullname: user.fullname,
      designation: effectiveRole,
      user: {
        id: user._id,
        name: user.fullname,
        role: effectiveRole,
        email: user.email
      }
    };

    res.status(200).json(responseData);

  } catch (error) {
    console.error("Impersonation error:", error);
    res.status(500).json({ message: "Server error during impersonation" });
  }
});

module.exports = router;
