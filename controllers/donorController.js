import Donor from "../models/Donor.js";

export const saveDonor = async (req, res) => {
  try {
    const email = req.body.email?.toLowerCase()?.trim();
    if (!email) return res.status(400).json({ message: "Email is required" });

    const donorData = { ...req.body };
    delete donorData.email;
    donorData.userEmail = email;

    if (req.file) donorData.profileImage = `/uploads/donors/${req.file.filename}`;

    const requiredFields = ["fullName","age","gender","mobile","bloodGroup","weight","city","zip","address"];
    donorData.isComplete = requiredFields.every(f => donorData[f] !== undefined && donorData[f] !== "");

    const donor = await Donor.findOneAndUpdate(
      { userEmail: email },
      { $set: donorData },
      { new: true, upsert: true }
    );

    return res.status(200).json({ success: true, donor });
  } catch (error) {
    console.error("SAVE DONOR ERROR: ", error);
    return res.status(500).json({ message: error.message });
  }
};

export const getDonor = async (req, res) => {
  try {
    const email = req.query.email?.toLowerCase();
    if (!email) return res.status(400).json({ message: "Email is required" });

    const donor = await Donor.findOne({ userEmail: email });
    return res.status(200).json(donor || null);
  } catch (error) {
    console.error("GET DONOR ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};

export const getAllDonors = async (req, res) => {
  try {
    const donors = await Donor.find({ isComplete: true });
    return res.status(200).json(donors);
  } catch (error) {
    console.error("GET ALL DONORS ERROR:", error);
    return res.status(500).json({ message: error.message });
  }
};
