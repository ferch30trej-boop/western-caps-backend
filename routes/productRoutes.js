const express = require("express");
const router = express.Router();
const {
  getProducts,
  getAllProductsAdmin,
  createProduct,
  deleteProduct,
  updateProduct
} = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getProducts);
router.get("/admin/all", protect, getAllProductsAdmin);
router.post("/", protect, createProduct);
router.delete("/:id", protect, deleteProduct);
router.put("/:id", protect, updateProduct);

module.exports = router;