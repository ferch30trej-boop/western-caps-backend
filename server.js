const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 RUTAS
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/customers", require("./routes/customerRoutes")); // 👈 NUEVA

// 🔗 CONEXIÓN A MONGO
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.log("Error MongoDB:", err.message));

// 🧪 RUTA DE PRUEBA
app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

const PORT = process.env.PORT || 5000;

// 🚀 SERVIDOR
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});