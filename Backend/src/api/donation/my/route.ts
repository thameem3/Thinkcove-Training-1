import { Request, Response, NextFunction, Application } from "express";
import jwt from "jsonwebtoken";
import { connectDB } from "@/config/db"; 
import Donation from "@/models/donationmodel"; 

connectDB().then(() => console.log("MongoDB Connected for Donation Route"));

// Middleware to verify token
const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers["authorization"];
    console.log("Authorization Header:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    console.log("Token received:", token);

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
        console.log("Decoded token:", decoded);

        (req as any).user = decoded; // attach user data to request
        next();
    } catch (error) {
        console.error("JWT Verify Error:", error);
        return res.status(403).json({ message: "Invalid token" });
    }
};

// Route to get user's donation history
const getMyDonations = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        console.log("Fetching donations for userId:", userId);

        const donations = await Donation.find({ userId });
        return res.json(donations);
    } catch (error) {
        console.error("Donation Fetch Error:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

// Export function to register route in Express
export default (app: Application) => {
    app.get("/api/donation/my", verifyToken, getMyDonations);
};
