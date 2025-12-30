import mongoose from "mongoose";

const donorSchema = new mongoose.Schema({
  userEmail: { type: String, required: true, unique: true },
  fullName: String,
  age: Number,
  gender: String,
  mobile: String,
  bloodGroup: String,
  weight: Number,
  lastDonation: String,
  medicalOk: Boolean,
  city: String,
  zip: String,
  address: String,
  profileImage: String, 
  isComplete: Boolean,
});

export default mongoose.model("Donor", donorSchema);
