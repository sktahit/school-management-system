import { Router } from "express";

const ContactRouter = Router();
import { authMiddleWare } from "../middlewares/auth.middleWare.js";
import { authorize } from "../middlewares/authorizeRole.middleware.js";

import * as ContactController from "../controllers/contact.controller.js";

ContactRouter.post("/", ContactController.contactUs);
ContactRouter.get(
  "/getAllcontacts",
  authMiddleWare,
  authorize("contact:read"),
  ContactController.getAllContacts,
);
ContactRouter.delete(
  "/delete-ById/:id",
  authMiddleWare,
  authorize("contact:delete"),
  ContactController.deleteContact,
);
ContactRouter.delete(
  "/delete-all",
  authMiddleWare,
  authorize("contact:delete"),
  ContactController.deleteAllContacts,
);
export default ContactRouter;
