import { Request, Response } from "express";
import Register from "../models/registermodel";
import bcrypt from "bcryptjs";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // 1. Check if user already exists
    const existingUser = await Register.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create new user with hashed password
    const newUser = new Register({
      ...req.body,
      password: hashedPassword,
    });

    await newUser.save();

    // 4. Return the saved user (without password)
    const { password: _, ...userWithoutPassword } = newUser.toObject();

    res.status(201).json({ message: "User created successfully", user: userWithoutPassword });
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ error: "Failed to create user" });
  }
};
