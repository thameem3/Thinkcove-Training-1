import { Request, Response } from "express";
import NGO from "../../models/ngo/ngomodel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// NGO Registration
export const registerNGO = async (req: Request, res: Response) => {
  try {
    const { ngoName, email, password, address, contactNumber } = req.body;

    const ngoExists = await NGO.findOne({ email });
    if (ngoExists) return res.status(400).json({ message: "NGO already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const ngo = new NGO({
      ngoName,
      email,
      password: hashedPassword,
      address,
      contactNumber
    });

    await ngo.save();
    res.status(201).json({ message: "NGO registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering NGO", error });
  }
};

// NGO Login
export const loginNGO = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const ngo = await NGO.findOne({ email });
    if (!ngo) return res.status(404).json({ message: "NGO not found" });

    const isMatch = await bcrypt.compare(password, ngo.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: ngo._id }, process.env.JWT_SECRET as string, {
      expiresIn: "1d"
    });

    res.json({ token, ngoName: ngo.ngoName });
  } catch (error) {
    res.status(500).json({ message: "Error logging in", error });
  }
};
