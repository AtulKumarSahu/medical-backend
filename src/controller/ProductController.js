import { isValidObjectId } from "mongoose";
import Product from "../modal/productModal.js";
import ApiResponse from "../utills/apiResponce.js";
import { StatusCodes } from "http-status-codes";

export const addProduct = async (req, res) => {
  try {
    const { name, price, selling_price, stock, category, expiry_date } =
      req.body;

    const imagePath = req.file.path;
    if (!imagePath) {
      return new ApiResponse(
        StatusCodes.NO_CONTENT,
        "Image is required"
      ).sendResponse(res);
    }

    // check if product already exists
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return new ApiResponse(
        StatusCodes.BAD_REQUEST,
        "This product is already available"
      ).sendResponse(res);
    }

    // Handle image upload (multer gives req.file)
    // let imagePath = null;
    // if (req?.file) {
    //   imagePath = req.file.path;
    // }

    // Create product
    const product = new Product({
      name,
      price,
      selling_price,
      stock,
      category,
      expiry_date,
      image: imagePath, // Save image path in DB
    });

    const savedProduct = await product.save();

    return new ApiResponse(
      StatusCodes.CREATED,
      "Product Created Successfully",
      savedProduct
    ).sendResponse(res);
  } catch (error) {
    return new ApiResponse(StatusCodes.BAD_REQUEST, error.message).sendResponse(
      res
    );
  }
};

export const updateProduct = async () => {
  try {
  } catch (error) {}
};

export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // validate ObjectId
    if (!isValidObjectId(id)) {
      return new ApiResponse(
        StatusCodes.BAD_REQUEST,
        "Product ID is invalid"
      ).sendResponse(res);
    }

    // find product
    const product = await Product.findById(id);
    if (!product) {
      return new ApiResponse(
        StatusCodes.NOT_FOUND,
        "No product found"
      ).sendResponse(res);
    }

    return new ApiResponse(
      StatusCodes.OK,
      "Product fetched successfully",
      product
    ).sendResponse(res);
  } catch (error) {
    return new ApiResponse(
      StatusCodes.INTERNAL_SERVER_ERROR,
      error.message
    ).sendResponse(res);
  }
};

export const deleteProduct = async () => {
  try {
  } catch (error) {}
};
