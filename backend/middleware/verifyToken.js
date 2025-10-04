import jwt from "jsonwebtoken";

/**
 * Middleware to verify JWT token from the Authorization header.
 */
export const verifyToken = (req, res, next) => {
  try {
    // Expecting header format: "Authorization: Bearer <token>"
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.split(" ")[1]; // Extract token after "Bearer"
    if (!token) {
      return res.status(401).json({ error: "No token provided" });
    }

    // Verify the token using the secret from environment variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach decoded payload to req.user
    next(); // Continue to the next middleware or route
  } catch (err) {
    console.error("Token verification error:", err.message);
    return res.status(403).json({ error: "Invalid or expired token" });
  }
};
