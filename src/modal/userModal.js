import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  level: {
    type: Number,
    required: true,
    default: 1,
  },
  date_of_account_creation: {
    type: Date,
    default: Date.now,
  },
  is_approved: {
    type: Boolean,
    default: false,
  },
  block: {
    type: Boolean,
    default: false,
  },
  name: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  pincode: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Blocked"],
    default: "Pending",
  },
});

userSchema.pre("save", function (next) {
  if (this.block) {
    this.status = "Blocked";
  } else if (this.is_approved) {
    this.status = "Approved";
  } else {
    this.status = "Pending";
  }
  next();
});

const User = mongoose.model("User", userSchema);
export default User;
