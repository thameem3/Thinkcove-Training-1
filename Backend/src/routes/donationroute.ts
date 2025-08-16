import express from "express";
import { getMonthlyDonations } from "../controllers/donationcontroller";
import { createDonation, getAcceptedDonations, getAllDonations, getAvailableDonations,updateDonationStatus } from "../controllers/donationcontroller";

const router = express.Router();
// Create a new donation
router.post("/", createDonation);
// Get all donations
router.get("/", getAllDonations);
// Get only available (pending) donations
router.get("/available", getAvailableDonations);
// Update donation status
router.put("/:id/status", updateDonationStatus);
router.get("/accepted", getAcceptedDonations);
router.get("/monthly", getMonthlyDonations);



export default router;
