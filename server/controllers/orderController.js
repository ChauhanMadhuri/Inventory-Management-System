const Order = require("../models/Order");
const Product = require("../models/Product");

// Create Order (Customer)
const createOrder = async (req, res) => {
  try {
    const {
      items,
      shippingAddress,
      paymentMethod,
      discount = 0,
      shippingCharge = 0
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items cannot be empty"
      });
    }

    if (!shippingAddress || !shippingAddress.name || !shippingAddress.phone || !shippingAddress.address) {
      return res.status(400).json({
        success: false,
        message: "Complete shipping address is required"
      });
    }

    // Verify stock and prepare order items
    let subtotal = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product || item.id || item._id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.name || "Item"}`
        });
      }

      const qty = Number(item.quantity) || 1;

      if (product.stock < qty) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for '${product.name}'. Available: ${product.stock}, Requested: ${qty}`
        });
      }

      const itemPrice = product.price;
      subtotal += itemPrice * qty;

      verifiedItems.push({
        product: product._id,
        name: product.name,
        image: product.image || item.image || "",
        price: itemPrice,
        quantity: qty
      });

      // Deduct stock
      product.stock -= qty;
      await product.save();
    }

    const totalAmount = Math.max(0, subtotal + Number(shippingCharge) - Number(discount));

    const order = await Order.create({
      customer: req.user._id,
      items: verifiedItems,
      shippingAddress,
      paymentMethod: paymentMethod === "Online" ? "Online" : "COD",
      paymentStatus: paymentMethod === "Online" ? "Paid" : "Pending",
      subtotal,
      shippingCharge: Number(shippingCharge),
      discount: Number(discount),
      totalAmount,
      orderStatus: "Pending"
    });

    const populatedOrder = await Order.findById(order._id)
      .populate("customer", "name email phone")
      .populate("items.product", "name image price");

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order: populatedOrder
    });

  } catch (error) {
    console.error("Order creation error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Logged-in Customer's Orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate("items.product", "name image price")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Single Order
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("customer", "name email phone")
      .populate("items.product", "name image price");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // Must be owner or admin
    if (
      order.customer._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this order"
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin: Get All Orders
const getAllOrders = async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.orderStatus = status;
    }

    const orders = await Order.find(filter)
      .populate("customer", "name email phone")
      .populate("items.product", "name image")
      .sort({ createdAt: -1 });

    // In-memory customer/product search if specified
    let filtered = orders;
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      filtered = orders.filter((o) => {
        const idMatch = o._id.toString().toLowerCase().includes(q);
        const custNameMatch = o.customer?.name?.toLowerCase().includes(q);
        const custEmailMatch = o.customer?.email?.toLowerCase().includes(q);
        const itemMatch = o.items.some((i) => i.name.toLowerCase().includes(q));
        return idMatch || custNameMatch || custEmailMatch || itemMatch;
      });
    }

    res.status(200).json({
      success: true,
      count: filtered.length,
      orders: filtered
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin: Update Order Status
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // If changing to Cancelled and wasn't already cancelled, restore stock
    if (orderStatus === "Cancelled" && order.orderStatus !== "Cancelled") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }

    if (orderStatus) {
      order.orderStatus = orderStatus;
      if (orderStatus === "Delivered") {
        order.paymentStatus = "Paid";
      }
    }

    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Admin: Delete Order
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Order deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Customer: Cancel Pending Order
const cancelMyOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      customer: req.user._id
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    if (order.orderStatus !== "Pending") {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel an order that is already in '${order.orderStatus}' status`
      });
    }

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity }
      });
    }

    order.orderStatus = "Cancelled";
    await order.save();

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
  cancelMyOrder
};
