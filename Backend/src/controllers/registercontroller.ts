import { Request, Response } from "express";
import Register from "../models/registermodel";
import bcrypt from "bcryptjs";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;

    // 1. Check if user already exists
    const existingUser = await Register.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create new user
    const newUser = new Register({
      ...req.body,
      password: hashedPassword,
    });

    await newUser.save();

    // 4. Return only what frontend needs
    res.status(201).json({
      message: "User created successfully",
      userId: newUser._id,  // 🔹 This is the key for profile fetching
      role: newUser.role    // 🔹 So you can redirect donor/ngo
    });

  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ error: "Failed to create user" });
  }
};

