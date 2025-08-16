  import { Request, Response } from "express";
  import Donation from "../models/donationmodel";
  import { error } from "console";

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
        status:"pending"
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

  export const getAvailableDonations = async (req: Request, res: Response) => {
    try {
      // Get all donations (latest first)
      const donations = await Donation.find().sort({ createdAt: -1 });

      res.json({ success: true, donations });
    } catch (error) {
      console.error("Error fetching donations:", error);
      res.status(500).json({ success: false, message: "Error fetching available donations" });
    }
  };


  export const updateDonationStatus = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const updatedDonation = await Donation.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      );

      if (!updatedDonation) {
        return res.status(404).json({ message: "Donation not found" });
      }

      res.status(200).json(updatedDonation);
    } catch (error) {
      res.status(500).json({ message: "Error updating donation", error });
    }
  };
  export const getAcceptedDonations = async (req:Request, res:Response) => {
    try {
      const donations = await Donation.find({ status: "accepted" });
      res.json({ donations });
    } catch (err) {
      res.status(500).json({ message: "error" });
    }
  };
export const getMonthlyDonations = async (req: Request, res: Response) => {
  try {
    const donations = await Donation.aggregate([
      {
        $group: {
          _id: { month: { $month: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          month: "$_id.month",
          count: 1,
        },
      },
      { $sort: { month: 1 } }
    ]);

    // All months with default 0 count
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    const finalData = months.map((name, index) => {
      const match = donations.find(d => d.month === index + 1);
      return { month: name, count: match ? match.count : 0 };
    });

    // Calculate trend
    const thisMonth = new Date().getMonth();
    const currentCount = finalData[thisMonth].count;
    const prevCount = finalData[thisMonth - 1 >= 0 ? thisMonth - 1 : 11].count;
    const trend = prevCount === 0 ? currentCount * 100 : ((currentCount - prevCount) / prevCount) * 100;

    res.json({ data: finalData, trend });
  } catch (err) {
    res.status(500).json({ message: "Error fetching monthly donations", error: err });
  }
};