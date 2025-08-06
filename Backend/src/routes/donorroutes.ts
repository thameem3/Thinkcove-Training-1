import express from "express";
import { getDonorProfile, updateDonorProfile } from "../controllers/donorcontroller";


const router = express.Router();

router.get("/profile",  getDonorProfile);
router.put("/profile",  updateDonorProfile);

export default router;
