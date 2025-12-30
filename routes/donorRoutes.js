import express from "express";
import { saveDonor, getDonor, getAllDonors } from "../controllers/donorController.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

// Save or update donor profile
router.post("/", upload.single("profileImage"), saveDonor);

// Get donor by email
router.get("/", getDonor);

// Get all donors
router.get("/all", getAllDonors);

export default router;
