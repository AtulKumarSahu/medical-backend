import bcrypt from "bcryptjs";
import User from "../modal/userModal.js";
import { genrateToken } from "../middleware/genrateToken.js";
import { findUser } from "../utills/helperFun.js";
import ApiResponse from "../utills/apiResponce.js";
import { StatusCodes } from "http-status-codes";
import asyncHandler from "../utills/asyncHandler.js";
import ApiError from "../utills/ApiError.js";


export const registerUser =asyncHandler(
   async (req, res) => {
  try {
    const { email, password, name, phone, address, pincode } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
     throw new ApiError(StatusCodes.BAD_REQUEST, "User already exists");
    }

    const hashedPass = await bcrypt.hash(password, 8);
    const user = new User({
      email,
      name,
      password: hashedPass,
      phone,
      address,
      pincode,
    });
    const savedUser = await user.save();
    const userObj = savedUser.toObject();
    delete userObj.password;
    return res.status(StatusCodes.CREATED).json(new ApiResponse(
      StatusCodes.CREATED,
      "User registered successfully",
      userObj
    ));
  } catch (error) {
    return res
      .status(error.statusCode || StatusCodes.BAD_REQUEST)
      .json(new ApiResponse(error.statusCode || StatusCodes.BAD_REQUEST, error.message || "Registration failed"));
  }
}
)


export const loginUser = asyncHandler(
  async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      throw new ApiError(StatusCodes.BAD_REQUEST, "Invalid credentials");
    }
    const isMatach = await bcrypt.compare(password, user.password);
    if (!isMatach) {
      throw new ApiError(StatusCodes.BAD_REQUEST, "Invalid credentials");
    }
    const token = genrateToken({
      id: user._id,
      email: user.email,
      role: user.role,
    });
    return res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(StatusCodes.OK, "Login successful", {
          token
        })
      );  
  } catch (error) {
    return res.status(error.statusCode || StatusCodes.BAD_REQUEST).json(new ApiResponse(error.statusCode || StatusCodes.BAD_REQUEST, error.message || "Login failed"));
  }
}
)
export const getUser = asyncHandler(
  async (req, res) => {
  try {
    // `req.user` is set by verifyToken middleware
    const userId = req.user.id;
    // Fetch user from DB, exclude password
    const user = await findUser(userId);

    if (!user) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    return res.status(StatusCodes.OK).json(new ApiResponse(
      StatusCodes.OK,
      "User fetched successfully",
      user
    ));
  } catch (error) {
    return res.status(error.statusCode || StatusCodes.BAD_REQUEST).json(new ApiResponse(error.statusCode || StatusCodes.BAD_REQUEST, error.message || "Failed to fetch user"));  
  }
}
)

export const updateUser = asyncHandler(
  async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const requester = req.user;

    const isSelf = requester.id === targetUserId;
    const isAdmin = requester.role === "admin";
    if (!isSelf && !isAdmin) {
     throw new ApiError(StatusCodes.FORBIDDEN, "Not authorized"
      );
    }

    const { name, phone, address, pincode, password, role, email } = req.body;

    const update = {};
    if (name !== undefined) update.name = name;
    if (phone !== undefined) update.phone = phone;
    if (address !== undefined) update.address = address;
    if (pincode !== undefined) update.pincode = pincode;

    // Only admin can change role or email
    if (isAdmin && role !== undefined) update.role = role;
    if (isAdmin && email !== undefined) update.email = email;

    if (password) {
      update.password = await bcrypt.hash(password, 8);
    }

    const updatedUser = await User.findByIdAndUpdate(targetUserId, update, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");              
    }

    return res.status(StatusCodes.OK).json(new ApiResponse( 
      StatusCodes.OK,
      "User updated successfully",
      updatedUser
    ));

  } catch (error) {
    return res.status(error.statusCode || StatusCodes.BAD_REQUEST).json(new ApiResponse(error.statusCode || StatusCodes.BAD_REQUEST, error.message || "Failed to update user"));            
  }
}
)

export const deleteUser = asyncHandler(
  async (req, res) => {
  try {
    const requester = req.user;
    if (requester.role !== "admin") {
     throw new ApiError(StatusCodes.FORBIDDEN, "Admin only");
    }

    const targetUserId = req.params.id;
    const deleted = await User.findByIdAndDelete(targetUserId);
    if (!deleted) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    return res.status(StatusCodes.OK).json(new ApiResponse(
      StatusCodes.OK,
      "User deleted successfully"
    ));
  } catch (error) {
    return res.status(error.statusCode || StatusCodes.BAD_REQUEST).json(new ApiResponse(error.statusCode || StatusCodes.BAD_REQUEST, error.message || "Failed to delete user"));    
  }
}
)

export const approveUser = asyncHandler(
  async (req, res) => {
  try {
    const requester = req.user;
    if (requester.role !== "admin") {
     throw new ApiError(StatusCodes.FORBIDDEN, "Admin only");
    }

    const targetUserId = req.params.id;
    const updated = await User.findByIdAndUpdate(
      targetUserId,
      { is_approved: true },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updated) {
      throw new ApiError(StatusCodes.NOT_FOUND, "User not found");
    }

    return res.status(StatusCodes.OK).json(new ApiResponse(
      StatusCodes.OK,
      "User approved successfully",
      updated
    ));
  } catch (error) {
    return res.status(error.statusCode || StatusCodes.BAD_REQUEST).json(new ApiResponse(error.statusCode || StatusCodes.BAD_REQUEST, error.message || "Failed to approve user"));
  }
}
)
