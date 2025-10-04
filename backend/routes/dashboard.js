import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { RoleModulePermissions } from "../models/RoleModulePermissions.js";

const router = express.Router();

/**
 * GET /dashboard
 * Protected route: returns dashboard info based on user role
 */
router.get("/", verifyToken, async (req, res) => {
  try {
    if (!req.user || !req.user.role) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const role = req.user.role.toLowerCase();
    const modules = await RoleModulePermissions.find({ role });

    res.json({
      dashboard: `${role}Dashboard`,
      modules,
    });
  } catch (err) {
    console.error("Dashboard fetch error:", err.message);
    res.status(500).json({ message: "Server error fetching dashboard" });
  }
});

export default router;
