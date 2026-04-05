const Customer = require("../models/Customer");

const registerCustomer = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Nombre y correo son obligatorios" });
    }

    let customer = await Customer.findOne({ email: email.toLowerCase() });

    if (!customer) {
      customer = new Customer({
        name,
        email: email.toLowerCase()
      });
      await customer.save();
    }

    res.status(201).json({
      message: "Cliente registrado correctamente",
      customer
    });
  } catch (error) {
    console.error("Error registrando cliente:", error);
    res.status(500).json({ message: "Error registrando cliente" });
  }
};

module.exports = {
  registerCustomer
};