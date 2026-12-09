import { Router } from "express";

const TeacherRouter = Router();
import { authMiddleWare } from "../middlewares/auth.middleWare.js";
import { authorize } from "../middlewares/authorizeRole.middleware.js";

import * as teacherContoller from "../controllers/teacher.controller.js";

TeacherRouter.post(
  "/",
  authMiddleWare,
  authorize("teacher:create"),
  teacherContoller.addTeacher,
);
TeacherRouter.get("/get-all-teacher", teacherContoller.getAllTeacher);
TeacherRouter.get("/get-teacher-By-id/:id", teacherContoller.getTeacherById);
TeacherRouter.put(
  "/update-teacher/:id",
  authMiddleWare,
  authorize("teacher:update"),
  teacherContoller.updateTeacher,
);
TeacherRouter.patch(
  "/partial-update/:id",
  authMiddleWare,
  authorize("teacher:update"),
  teacherContoller.updateTeacherPartial,
);
TeacherRouter.delete(
  "/remove-teacher/:id",
  authMiddleWare,
  authorize("teacher:delete"),
  teacherContoller.removeTeacher,
);

export default TeacherRouter;
