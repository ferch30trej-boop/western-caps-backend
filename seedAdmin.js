const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

dotenv.config();

async function seedAdmin() {
  try {
    console.log(process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);

    const existing = await User.findOne({ email: "admin@westerncaps.com" });
    if (existing) {
      console.log("El admin ya existe");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("Admin12345", 10);

    await User.create({
      name: "Admin",
      email: "admin@westerncaps.com",
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin creado");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedAdmin();