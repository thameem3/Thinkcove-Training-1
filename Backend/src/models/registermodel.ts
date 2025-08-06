import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  mobile: { type: String, required: true },
  address: { type: String, required: true },
  role: { type: String, enum: ["donor", "ngo"], required: true },
  donorType: { type: String }, 
  orgName: { type: String },
  contactPerson: { type: String },
}, {
  timestamps: true,
});

const Register = mongoose.model("Register", registerSchema);
export default Register;
