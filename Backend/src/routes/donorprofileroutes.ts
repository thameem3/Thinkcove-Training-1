import express from "express";
import { getDonorProfile, updateDonorProfile } from "../controllers/donorprofilecontroller";

const router = express.Router();

router.get("/profile/:id", getDonorProfile);
router.put("/profile/:id", updateDonorProfile);

export default router;
