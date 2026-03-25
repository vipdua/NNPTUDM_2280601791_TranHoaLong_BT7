const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
            unique: true,
        },

        stock: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },

        reserved: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },

        soldCount: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// (optional) số lượng có thể bán
inventorySchema.virtual("available").get(function () {
    return this.stock - this.reserved;
});

module.exports = mongoose.model("Inventory", inventorySchema);