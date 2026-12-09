import jwt from "jsonwebtoken";

import config from "../config/config.js";

// Generate Access Token

export const generateAccessToken = (userId, sessionId) => {
  return jwt.sign({ id: userId, sessionId }, config.JWT_ACCESS_SECRET, {
    expiresIn: "15m",
  });
};

export const generateRefreshToken = (userId, sessionId) => {
  return jwt.sign({ id: userId, sessionId }, config.JWT_REFRESH_SECRET, {
    expiresIn: "7d",
  });
};
