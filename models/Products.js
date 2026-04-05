const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    color: { type: String, required: true },
    style: { type: String, required: true },
    stock: { type: Number, default: 0 },
    tag: { type: String, default: "Disponible" },
    description: { type: String, default: "" },
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);