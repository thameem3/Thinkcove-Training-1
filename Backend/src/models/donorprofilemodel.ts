import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  password: String,
  role: String,
  phone: String,
  address: String,
  donorType: String,
  organizationName: String,
});

const User = mongoose.model("User", userSchema);
export default User;
