import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const genrateToken = (user) => {
  try {
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.EXPIRE_IN || "24h",
      }
    );

    return token;
  } catch (error) {
    console.error("Error generating token:", error);
    throw new Error("Token generation failed");
  }
};
