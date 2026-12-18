
import express from "express";

import {
  getAdvertisements,
  addAdvertisement,
  deleteAdvertisement,
} from "../controllers/advertisementController.js";

import upload from "../middleware/uploadMiddleware.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Public: View advertisements
router.get("/", getAdvertisements);

// Admin only: Add advertisement
router.post(
  "/",
  adminAuth,
  upload.single("file"),
  addAdvertisement
);

// Admin only: Delete advertisement
router.delete("/:id", adminAuth, deleteAdvertisement);

export default router;
