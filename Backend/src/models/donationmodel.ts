import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    donorId: { type: String, required: false }, // we'll use login later
    title: String,
    foodType: String,
    quantity: String,
    expiryTime: String,
    address:{ type: String, required: true },
    contactNumber: String,
    availableTime: String,
    deliveryType: String,
    status: { type: String,
    enum: ["pending", "accepted", "completed"],
    default: "pending" }

  },
  { timestamps: true }
);

const Donation = mongoose.model("Donation", donationSchema);
export default Donation;
