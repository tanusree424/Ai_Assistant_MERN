import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(
      token,
      process.env.SECRET_KEY || "TanusreeBasuChoudhury"
    );

    req.userId = decoded.userId;

    next();

  } catch (error) {
    return res.status(401).json({ message: "Invalid or Expired Token" });
  }
};

export default authMiddleware