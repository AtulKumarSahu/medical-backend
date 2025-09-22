import express from "express";
import {
  getUser,
  loginUser,
  registerUser,
  updateUser,
  deleteUser,
  approveUser,
} from "../controller/UserController.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { authorizeRoles } from "../middleware/authorizeRole.js";
import { addProduct, getProduct } from "../controller/ProductController.js";
import upload from "../middleware/uploadImage.js";

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.get("/getUser", verifyToken, getUser);

authRouter.post("/product", verifyToken, upload.single("image"), addProduct);
authRouter.get("/product/:id", verifyToken, getProduct);
// authRouter.post("/product", verifyToken, addProduct);

// user management
authRouter.put("/user/:id", verifyToken, updateUser);
authRouter.delete(
  "/user/:id",
  verifyToken,
  // authorizeRoles("admin"),
  deleteUser
);

// approvals
authRouter.patch(
  "/user/:id/approve",
  verifyToken,
  // authorizeRoles("admin"),
  approveUser
);

export default authRouter;
