import mongoose from "mongoose";
import User from "../modal/userModal.js";

export const findUser = async (id) => {
  try {
    if (!mongoose.isValidObjectId(id)) {
      throw new Error("Invalid User ID");
    }
    const user = await User.findById(id).select("-password");
    return user;
  } catch (error) {
    throw new Error(error.message);
  }
};
