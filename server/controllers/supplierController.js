const Supplier = require("../models/Supplier");

// Get all suppliers
const getSuppliers = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status.toLowerCase();
    }

    if (search && search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { email: { $regex: search.trim(), $options: "i" } },
        { company: { $regex: search.trim(), $options: "i" } },
        { phone: { $regex: search.trim(), $options: "i" } }
      ];
    }

    const suppliers = await Supplier.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: suppliers.length,
      suppliers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get single supplier
const getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      success: true,
      supplier
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add supplier
const addSupplier = async (req, res) => {
  try {
    const { name, email, phone, company, address, city, state, pincode, status } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Supplier name is required"
      });
    }

    if (!phone || !phone.trim()) {
      return res.status(400).json({
        success: false,
        message: "Supplier phone is required"
      });
    }

    const supplier = await Supplier.create({
      name: name.trim(),
      email: email ? email.toLowerCase().trim() : "",
      phone: phone.trim(),
      company: company ? company.trim() : "",
      address: address ? address.trim() : "",
      city: city || "",
      state: state || "",
      pincode: pincode || "",
      status: status ? status.toLowerCase() : "active"
    });

    res.status(201).json({
      success: true,
      message: "Supplier added successfully",
      supplier
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update supplier
const updateSupplier = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (updateData.status) {
      updateData.status = updateData.status.toLowerCase();
    }
    if (updateData.email) {
      updateData.email = updateData.email.toLowerCase().trim();
    }

    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Supplier updated successfully",
      supplier
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete supplier
const deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);

    if (!supplier) {
      return res.status(404).json({
        success: false,
        message: "Supplier not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Supplier deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getSuppliers,
  getSupplierById,
  addSupplier,
  updateSupplier,
  deleteSupplier
};
