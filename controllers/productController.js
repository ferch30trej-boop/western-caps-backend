const Product = require("../models/Products");

// 📦 Obtener productos activos (para tienda)
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({ active: true }).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error("Error obteniendo productos:", error);
    res.status(500).json({ message: "Error obteniendo productos" });
  }
};

// 🔐 Obtener TODOS los productos (admin)
const getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error("Error obteniendo productos admin:", error);
    res.status(500).json({ message: "Error obteniendo productos admin" });
  }
};

// ➕ Crear producto
const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error("Error creando producto:", error);
    res.status(500).json({
      message: "Error creando producto",
      error: error.message
    });
  }
};

// ❌ Eliminar producto
const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json({ message: "Producto eliminado" });
  } catch (error) {
    console.error("Error eliminando producto:", error);
    res.status(500).json({ message: "Error eliminando producto" });
  }
};

// ✏️ Actualizar producto
const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.json(updatedProduct);
  } catch (error) {
    console.error("Error actualizando producto:", error);
    res.status(500).json({ message: "Error actualizando producto" });
  }
};

module.exports = {
  getProducts,
  getAllProductsAdmin,
  createProduct,
  deleteProduct,
  updateProduct
};