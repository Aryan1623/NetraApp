// controllers/userController.js
import userModel from "./userModel.js";

// Register a new tourist
const registerUser = async (req, res) => {
  try {
    const {
      name,
      aadhar,
      passport,
      password,
      age,
      gender,
      userId,
      emergencyContact,
      destination,
      nationality,
    } = req.body;

    // ✅ Validate required fields
    // if (!name || !aadhar || !passport || !password || !age || !gender || !userId || !nationality) {
    //   return res.status(400).json({ message: "All required fields must be provided" });
    // }

    // ✅ Check if userId, Aadhar or Passport already exists
    const existingUser = await userModel.findOne({
      $or: [{ userId }, { aadhar }, { passport }],
    });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with given Aadhar, Passport, or userId" });
    }

    // ✅ Create new user
    const newUser = await userModel.create({
      name,
      aadhar,
      passport,
      password,
      age,
      gender,
      userId,
      emergencyContact,
      destination,
      nationality,
      startCoordinates: [0, 0], // Default start coordinates
      endCoordinates: [0, 0],   // Default end coordinates
    });

    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update live location and safety score
const liveLocation = async (req, res) => {
  try {
    const { userId, latitude, longitude, safetyScore, sosButton } = req.body;

    const user = await userModel.findOne({ userId });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.liveLocation = [latitude, longitude];
    if (safetyScore !== undefined) user.safetyScore = safetyScore;
    if (sosButton !== undefined) user.sosButton = sosButton;

    await user.save();

    res.status(200).json({ message: "Live location updated", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Serve user data (for dashboard)
const serveUser = async (req, res) => {
  try {
    const userId = req.body.userId;
    const user = await userModel.findOne({ userId });
    if (!user) return res.status(404).json({ message: "User not found" });

    
  } catch (error) {
    console.error("Error serving user data:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export { registerUser, liveLocation, serveUser };