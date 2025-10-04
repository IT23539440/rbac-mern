import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

const authMiddleware = (...roles) => async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("Auth Header:", authHeader);

    const token = authHeader?.split(" ")[1];
    if (!token) {
      console.log("❌ No token provided");
      return res.status(401).json({ message: "Unauthorized: No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Decoded JWT:", decoded);

    req.user = await User.findById(decoded.id);
    if (!req.user) {
      console.log("❌ User not found in DB");
      return res.status(401).json({ message: "Unauthorized: User not found" });
    }

    console.log("✅ User from DB:", req.user);

    if (!roles.includes(req.user.role)) {
      console.log(`❌ Forbidden: required roles ${roles}, but user role is ${req.user.role}`);
      return res.status(403).json({ message: "Forbidden: insufficient role" });
    }

    next();
  } catch (err) {
    console.log("❌ JWT error:", err.message);
    res.status(401).json({ message: "Unauthorized", error: err.message });
  }
};

export default authMiddleware;
