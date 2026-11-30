const Offer = require("../models/Offer");

// Get Active Offers (Public)
const getOffers = async (req, res) => {
  try {
    const { all } = req.query;
    const filter = all === "true" ? {} : { status: "active" };

    const offers = await Offer.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: offers.length,
      offers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Validate Coupon Code
const validateCoupon = async (req, res) => {
  try {
    const { code, cartAmount } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        message: "Coupon code is required"
      });
    }

    const offer = await Offer.findOne({
      couponCode: code.toUpperCase().trim(),
      status: "active"
    });

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Invalid or inactive coupon code"
      });
    }

    // Check expiry
    const now = new Date();
    if (offer.endDate && new Date(offer.endDate) < now) {
      return res.status(400).json({
        success: false,
        message: "This coupon code has expired"
      });
    }

    if (offer.startDate && new Date(offer.startDate) > now) {
      return res.status(400).json({
        success: false,
        message: "This coupon code is not yet active"
      });
    }

    let discount = 0;
    const subtotal = Number(cartAmount) || 0;

    if (offer.discountType === "percentage") {
      discount = Math.round((subtotal * offer.discountValue) / 100);
    } else {
      discount = Math.min(offer.discountValue, subtotal);
    }

    res.status(200).json({
      success: true,
      message: `Coupon applied: ${offer.title}`,
      coupon: {
        code: offer.couponCode,
        discountType: offer.discountType,
        discountValue: offer.discountValue,
        calculatedDiscount: discount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add Offer (Admin)
const addOffer = async (req, res) => {
  try {
    const {
      title,
      description,
      discountType,
      discountValue,
      couponCode,
      startDate,
      endDate,
      status
    } = req.body;

    if (!title || !discountValue || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Title, discount value, start date, and end date are required"
      });
    }

    const offer = await Offer.create({
      title,
      description: description || "",
      discountType: discountType || "percentage",
      discountValue: Number(discountValue),
      couponCode: couponCode ? couponCode.toUpperCase().trim() : undefined,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      status: status || "active"
    });

    res.status(201).json({
      success: true,
      message: "Offer created successfully",
      offer
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Update Offer (Admin)
const updateOffer = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (updateData.couponCode) {
      updateData.couponCode = updateData.couponCode.toUpperCase().trim();
    }

    const offer = await Offer.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Offer updated successfully",
      offer
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Offer (Admin)
const deleteOffer = async (req, res) => {
  try {
    const offer = await Offer.findByIdAndDelete(req.params.id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Offer deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getOffers,
  validateCoupon,
  addOffer,
  updateOffer,
  deleteOffer
};
