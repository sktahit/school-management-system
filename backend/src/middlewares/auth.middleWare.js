import userModel from "../models/user.model.js";

import config from "../config/config.js";
import jwt from "jsonwebtoken";
import sessionModel from "../models/session.model.js";

export const authMiddleWare = async (req, res, next) => {
  // Extract Authorization header
  const authHeader = req.headers.authorization;

  // Check whether Authorization header exists and uses Bearer
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authorization token missing or invalid format",
    });
  }
  // Extract actual JWT token
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "UnAuthorized" });
  }
  try {
    const decoded = jwt.verify(token, config.JWT_ACCESS_SECRET);
    const session = await sessionModel.findOne({
      _id: decoded.sessionId,
      userId: decoded.id,
      revoked: false,
    });
    if (!session) {
      return res.status(401).json({ message: "No session matched" });
    }
    const user = await userModel.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "user not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Bad request" });
  }
};
