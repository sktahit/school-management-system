import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },
    refreshToken: {
      type: String,
      required: [true, "Refresh token required"],
    },
    ip: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    revoked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);
const sessionModel = mongoose.model("Session", sessionSchema);

export default sessionModel;
