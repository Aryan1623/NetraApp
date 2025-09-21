import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    aadhar: { type: String, required: true, unique: true },
    passport: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    age : { type: Number, required: true },
    gender : { type: String, required: true },
    userId: { type: String, required: true, unique: true },
    emergencyContact: { type: String, default: "" },
    destination: { type: String, default: "" },
    startCoordinates: { type: [Number], default: [0, 0] }, // [lng, lat]
    endCoordinates: { type: [Number], default: [0, 0] },   // [lng, lat]
    safetyScore: { type: Number, default: 0 },
    liveLocation: { type: [Number], default: [0, 0] },     // [lng, lat]
    sosButton: { type: Boolean, default: false },
    nationality: { type: String, required: true },
  },
  { timestamps: true }
);



userSchema.index({ name: "text" });

const userModel = mongoose.models.user || mongoose.model("user", userSchema);
export default userModel;