
const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        discountType: {
            type: String,
            enum: ["percentage", "fixed"],
            default: "percentage"
        },

        discountValue: {
            type: Number,
            required: true,
            min: 0
        },

        couponCode: {
            type: String,
            unique: true,
            sparse: true,
            uppercase: true
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

const Offer = mongoose.model("Offer", offerSchema);

module.exports = Offer;
