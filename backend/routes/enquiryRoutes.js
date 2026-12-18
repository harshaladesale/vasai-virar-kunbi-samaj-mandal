
import express from "express";

import {
  addEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} from "../controllers/enquiryController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Public route - Submit enquiry
router.post("/", addEnquiry);

// Admin protected routes
router.get("/", adminAuth, getAllEnquiries);
router.patch("/:id/status", adminAuth, updateEnquiryStatus);
router.delete("/:id", adminAuth, deleteEnquiry);

export default router;
