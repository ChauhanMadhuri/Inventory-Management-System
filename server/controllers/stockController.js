const Stock = require("../models/Stock");
const Product = require("../models/Product");

// Get Stock Transaction History
const getStockLogs = async (req, res) => {
  try {
    const { productId, type } = req.query;
    const filter = {};

    if (productId) filter.product = productId;
    if (type) filter.type = type.toUpperCase();

    const logs = await Stock.find(filter)
      .populate("product", "name sku stock image price")
      .populate("supplier", "name company phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: logs.length,
      logs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Record Stock IN / OUT Adjustment
const adjustStock = async (req, res) => {
  try {
    const { product: productId, supplier, quantity, type, note } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product is required"
      });
    }

    const qty = Number(quantity);
    if (isNaN(qty) || qty <= 0) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a positive number"
      });
    }

    const stockType = (type || "").toUpperCase();
    if (!["IN", "OUT"].includes(stockType)) {
      return res.status(400).json({
        success: false,
        message: "Stock type must be 'IN' or 'OUT'"
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    if (stockType === "OUT" && product.stock < qty) {
      return res.status(400).json({
        success: false,
        message: `Cannot remove ${qty} units. Current stock is only ${product.stock}.`
      });
    }

    // Create stock movement record
    const stockRecord = await Stock.create({
      product: productId,
      supplier: supplier || null,
      quantity: qty,
      type: stockType,
      note: note || ""
    });

    // Update product stock level
    if (stockType === "IN") {
      product.stock += qty;
    } else {
      product.stock -= qty;
    }
    await product.save();

    const populatedRecord = await Stock.findById(stockRecord._id)
      .populate("product", "name sku stock")
      .populate("supplier", "name company");

    res.status(201).json({
      success: true,
      message: `Stock ${stockType} recorded successfully. Current stock is ${product.stock}.`,
      record: populatedRecord,
      newStock: product.stock
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get Inventory Stock Summary
const getStockSummary = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "name")
      .select("name sku price stock status category");

    const totalItems = products.reduce((acc, p) => acc + (p.stock || 0), 0);
    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
    const outOfStockCount = products.filter((p) => p.stock === 0).length;
    const totalInventoryValue = products.reduce(
      (acc, p) => acc + (p.price || 0) * (p.stock || 0),
      0
    );

    res.status(200).json({
      success: true,
      summary: {
        totalProducts: products.length,
        totalItems,
        lowStockCount,
        outOfStockCount,
        totalInventoryValue
      },
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getStockLogs,
  adjustStock,
  getStockSummary
};
