const express = require("express");
const { router: productRouter } = require("./router/product-router");

const app = express();
const PORT = 3000;

// middleware ตัวนี้ใช้ log ว่ามี request อะไรเข้ามาบ้าง
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// middleware นี้ทำให้ Express อ่าน JSON จาก req.body ได้
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Backend assessment server is running 🌍" });
});

// รวม route ของ products ไว้ที่ /products
app.use("/products", productRouter);

// error-handling middleware ต้องอยู่ท้ายสุด
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} 🌍`);
});
