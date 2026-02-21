import express from "express";
import {addProduct,getAllProducts,updateProduct,deleteProduct } from "../controller/productController.js";

const productRouter = express.Router();

// Add Product (Admin only)
productRouter.post("/", addProduct);

// Get All Products (Public)
productRouter.get("/", getAllProducts);

// Update Product (Admin only)
productRouter.put("/:id", updateProduct);

// Delete Product (Admin only)
productRouter.delete("/:id", deleteProduct);

export default productRouter;
