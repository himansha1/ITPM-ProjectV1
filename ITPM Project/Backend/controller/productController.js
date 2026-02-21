import Product from "../models/product.js";

// ================= ADD PRODUCT =================
export async function addProduct(req, res) {
    try {

        const newProduct = new Product(req.body);
        await newProduct.save();

        res.status(201).json({
            message: "Product added successfully",
            product: newProduct
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// ================= GET ALL PRODUCTS =================
export async function getAllProducts(req, res) {
    try {

        const products = await Product.find();
        res.json(products);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// ================= UPDATE PRODUCT =================
export async function updateProduct(req, res) {
    try {

        const productId = req.params.id;

        const updatedProduct = await Product.findByIdAndUpdate(
            productId,
            req.body,
        );

        res.json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// ================= DELETE PRODUCT =================
export async function deleteProduct(req, res) {
    try {

        const productId = req.params.id;

        await Product.findByIdAndDelete(productId);

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
