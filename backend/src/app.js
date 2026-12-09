import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
// Importing Routes
import ContactRouter from "./routes/contact.route.js";

import EventRouter from "./routes/event.route.js";
import GalleryRouter from "./routes/gallery.route.js";
import NoticeRouter from "./routes/notice.route.js";
import TeacherRouter from "./routes/teacher.route.js";
import UserRouter from "./routes/user.route.js";
// Loagger to log the request and response
import morgan from "morgan";

const app = express();
app.use(cookieParser());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/user", UserRouter);
app.use("/api/contact", ContactRouter);
app.use("/api/event", EventRouter);
app.use("/api/gallery", GalleryRouter);
app.use("/api/notice", NoticeRouter);
app.use("/api/teacher", TeacherRouter);

export default app;
