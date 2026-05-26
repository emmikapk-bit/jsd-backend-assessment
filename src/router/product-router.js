const express = require("express");
const { products } = require("../mockData/productData");

const router = express.Router();

function findProductById(id) {
  return products.find((product) => product.id === id);
}

// ตรวจสอบข้อมูลก่อนสร้างหรือแก้ไขสินค้า
function validateProductInput(name, price, quantity) {
  if (!name || typeof name !== "string") {
    return "name is required and must be a string";
  }

  if (typeof price !== "number" || Number.isNaN(price)) {
    return "price is required and must be a number";
  }

  if (
    quantity !== undefined &&
    (typeof quantity !== "number" || Number.isNaN(quantity))
  ) {
    return "quantity must be a number";
  }

  return null;
}

// ดูสินค้าทั้งหมด พร้อมรองรับ query string เช่น ?name=matcha&sort=asc
router.get("/", (req, res) => {
  const { name, sort } = req.query;
  let filteredProducts = [...products];

  if (name) {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(String(name).toLowerCase()),
    );
  }

  if (sort === "asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  res.status(200).json(filteredProducts);
});

// ดูสินค้า 1 ชิ้นตาม id
router.get("/:id", (req, res) => {
  const product = findProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.status(200).json(product);
});

// สร้างสินค้าใหม่
router.post("/", (req, res) => {
  const { name, price, quantity } = req.body || {};
  const errorMessage = validateProductInput(name, price, quantity);

  if (errorMessage) {
    return res.status(400).json({ message: errorMessage });
  }
  const nextId = String(
    (products.reduce((max, p) => Math.max(max, Number(p.id)), 0) || 0) + 1,
  );

  const newProduct = {
    id: nextId,
    name,
    price,
    quantity: quantity ?? 0,
  };

  products.push(newProduct);

  return res.status(201).json(newProduct);
});

// แก้ไขสินค้าทั้งชิ้นตาม id
router.put("/:id", (req, res) => {
  const product = findProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price, quantity } = req.body || {};
  const errorMessage = validateProductInput(name, price, quantity);

  if (errorMessage) {
    return res.status(400).json({ message: errorMessage });
  }

  product.name = name;
  product.price = price;
  product.quantity = quantity ?? 1;

  return res.status(200).json(product);
});

// ลบสินค้าตาม id
router.delete("/:id", (req, res) => {
  const productIndex = products.findIndex(
    (product) => product.id === req.params.id,
  );

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];

  return res.status(200).json({
    message: "Product deleted successfully",
    deletedProduct,
  });
});

module.exports = { router };
