import mongoose, { Document, Schema } from "mongoose";

export interface INGO extends Document {
  ngoName: string;
  email: string;
  password: string;
  address: string;
  contactNumber: string;
}

const ngoSchema = new Schema<INGO>(
  {
    ngoName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    address: { type: String, required: true },
    contactNumber: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model<INGO>("NGO", ngoSchema);
