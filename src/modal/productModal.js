// src/models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  selling_price: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
  expiry_date: {
    type: String,
    required: false,
  },
  image: {
    type: String,
    required: false,
  },
});

productSchema.pre("save", function (next) {
  if (this.stock >= 1) {
    this.isAvailable = true;
  } else {
    this.isAvailable = false;
  }
  next();
});

const Product = mongoose.model("Product", productSchema);
export default Product;
