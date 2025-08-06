import { Request, Response } from "express";
import Donation from "../models/donationmodel";

export const createDonation = async (req: Request, res: Response) => {
  try {
    const {
      title,
      foodType,
      quantity,
      expiryTime,
      address,
      contactNumber,
      availableTime,
      deliveryType,
    } = req.body;

    const donation = new Donation({
      title,
      foodType,
      quantity,
      expiryTime,
      address,
      contactNumber,
      availableTime,
      deliveryType,
    });

    await donation.save();
    res.status(201).json({ message: "Donation saved", donation });
  } catch (error) {
    console.error("Error saving donation:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllDonations = async (req: Request, res: Response) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json(donations);
  } catch (error) {
    console.error("Error fetching donations:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

