import mongoose from "mongoose";

const donorSchema = new mongoose.Schema({
  name: String,
  email: String,
  contactNumber: String,
  address: String,
  donorType: String, // Individual / Organization
  role: String, // donor
});

export default mongoose.models.Donor || mongoose.model("Donor", donorSchema);
