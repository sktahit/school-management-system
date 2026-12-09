import { Router } from "express";

const NoticeRouter = Router();
import { authMiddleWare } from "../middlewares/auth.middleWare.js";
import { authorize } from "../middlewares/authorizeRole.middleware.js";
import * as noticeController from "../controllers/notice.controller.js";

NoticeRouter.post(
  "/",
  authMiddleWare,
  authorize("notice:create"),
  noticeController.createNotice,
);
NoticeRouter.get("/getAllNotice", noticeController.getAllNotice);
NoticeRouter.get("/getNotice/:id", noticeController.getNoticeById);
NoticeRouter.put(
  "/updateNotice/:id",
  authMiddleWare,
  authorize("notice:update"),
  noticeController.updateNotice,
);
NoticeRouter.delete(
  "/deleteNotice/:id",
  authMiddleWare,
  authorize("notice:delete"),
  noticeController.deleteNotice,
);

export default NoticeRouter;
