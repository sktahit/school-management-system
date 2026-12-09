import { Router } from "express";

const EventRouter = Router();
import { authMiddleWare } from "../middlewares/auth.middleWare.js";
import { authorize } from "../middlewares/authorizeRole.middleware.js";

import * as EventController from "../controllers/event.controller.js";

EventRouter.post(
  "/",
  authMiddleWare,
  authorize("event:create"),
  EventController.createEvent,
);
EventRouter.get("/getAllEvents", EventController.getAllEvents);
EventRouter.get("/get-edit-event/:id", EventController.getEventById);
EventRouter.put(
  "/updateEvent/:id",
  authMiddleWare,
  authorize("event:update"),
  EventController.updateEvent,
);
EventRouter.delete(
  "/deleteEvent/:id",
  authMiddleWare,
  authorize("event:delete"),
  EventController.deleteEvent,
);

export default EventRouter;
