import { Router } from "express";
const GalleryRouter = Router();
import { authMiddleWare } from "../middlewares/auth.middleWare.js";
import { authorize } from "../middlewares/authorizeRole.middleware.js";
import * as GalleryController from "../controllers/gallery.controller.js";

GalleryRouter.post(
  "/",
  authMiddleWare,
  authorize("gallery:create"),
  GalleryController.createGallery,
);
GalleryRouter.get("/getAllGalleries", GalleryController.getAllGalleries);
GalleryRouter.get("/getGallery/:id", GalleryController.getGalleryById);
GalleryRouter.put(
  "/updateGallery/:id",
  authMiddleWare,
  authorize("gallery:update"),
  GalleryController.updateGallery,
);
GalleryRouter.delete(
  "/deleteGallery/:id",
  authMiddleWare,
  authorize("gallery:delete"),
  GalleryController.deleteGallery,
);

export default GalleryRouter;
