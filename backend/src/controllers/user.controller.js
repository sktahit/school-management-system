import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import config from "../config/config.js";
import jwt from "jsonwebtoken";

import sessionModel from "../models/session.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/token.utils.js";
//
//create User
export const createUser = async (req, res) => {
  const { username, email, password, userType } = req.body;

  try {
    const isAlreadyRegistered = await userModel.findOne({
      $or: [{ username }, { email }],
    });
    if (isAlreadyRegistered) {
      return res.status(409).json({
        message: "User already registered",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.create({
      username,
      email,
      password: hashedPassword,
      userType,
    });
    return res.status(201).json({
      message: `${user?.userType} account created Successfully`,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
//
// login implimentation
export const login = async (req, res) => {
  const email = req.body.email.trim().toLowerCase();
  const { password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }
  let user;
  try {
    user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid Email or password" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid Email or password" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Interal server error" });
  }

  try {
    const session = new sessionModel({
      userId: user._id,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
    });
    const refreshToken = generateRefreshToken(user._id, session._id);
    const refreshTokenHashed = await bcrypt.hash(refreshToken, 10);
    session.refreshToken = refreshTokenHashed;
    await session.save();
    const accessToken = generateAccessToken(user._id, session._id);
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.status(200).json({
      message: "User logged in successfully",
      user: {
        username: user.username,
        email: user.email,
        userType: user.userType,
      },
      accessToken,
    });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: "Bad request" });
  }
};
//
//generate new Access token with refresh token
//
export const accessTokenGenerate = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token not provided" });
  }
  try {
    const decoded = jwt.verify(refreshToken, config.JWT_REFRESH_SECRET);

    // find active session
    const session = await sessionModel.findOne({
      _id: decoded.sessionId,
      userId: decoded.id,
      revoked: false,
    });
    if (!session) {
      return res.status(401).json({ message: "No session found" });
    }
    // Token validation
    const isValidToken = await bcrypt.compare(
      refreshToken,
      session.refreshToken,
    );
    if (!isValidToken) {
      return res.status(401).json({ message: "invalid token" });
    }
    // validate user
    const user = await userModel.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "user not found" });
    }
    const accessToken = generateAccessToken(user._id, session._id);
    const newRefreshToken = generateRefreshToken(user._id, session._id);
    const newRefreshTokenHashed = await bcrypt.hash(newRefreshToken, 10);
    // update session
    const updateResult = await sessionModel.updateOne(
      { _id: session._id, refreshToken: session.refreshToken, revoked: false },
      {
        $set: { refreshToken: newRefreshTokenHashed },
      },
    );
    // Ensure the session wasn't changed or revoked
    if (updateResult.modifiedCount !== 1) {
      return res.status(401).json({
        message: "Session expired or refresh token already used",
      });
    }
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7days
    });
    res.status(200).json({
      message: "accesstoken refreshed",
      user: { username: user.username, email: user.email },
      accessToken,
    });
  } catch (err) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
};

// logout

export const logout = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh Token not provided" });
  }

  try {
    const decoded = jwt.verify(refreshToken, config.JWT_REFRESH_SECRET);
    const session = await sessionModel.findOne({
      _id: decoded.sessionId,
      userId: decoded.id,
      revoked: false,
    });
    if (!session) {
      return res.status(401).json({
        message: "Invalid or revoked session",
      });
    }
    const isTokenValid = await bcrypt.compare(
      refreshToken,
      session.refreshToken,
    );
    if (!isTokenValid) {
      return res.status(401).json({ message: "Invalid token" });
    }
    session.revoked = true;
    await session.save();
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: error.message });
  }
};
//
// logout All
export const logoutAll = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token not provided" });
  }
  try {
    const decoded = jwt.verify(refreshToken, config.JWT_REFRESH_SECRET);
    const session = await sessionModel.findOne({
      _id: decoded.sessionId,
      userId: decoded.id,
      revoked: false,
    });
    if (!session) {
      return res.status(401).json({ message: "invalid or revoked session" });
    }
    const isTokenValid = await bcrypt.compare(
      refreshToken,
      session.refreshToken,
    );
    if (!isTokenValid) {
      return res.status(401).json({ message: "invalid refresh token" });
    }
    await sessionModel.updateMany(
      { userId: decoded.id, revoked: false },
      { $set: { revoked: true } },
    );
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });
    res.status(200).json({ message: "seccessfully Logout from all Devices" });
  } catch (error) {
    console.log(error.message);

    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        message: "Invalid or expired refresh token",
      });
    }

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
