var express = require("express");
var router = express.Router();
let inventoryModel = require("../schemas/inventory");

router.get("/", async (req, res) => {
    let data = await inventoryModel.find().populate("product");
    res.send(data);
});

router.get("/:id", async (req, res) => {
    try {
        let data = await inventoryModel
            .findOne({ product: req.params.id })
            .populate("product");

        if (!data) return res.status(404).send("Not found");

        res.send(data);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

router.post("/add-stock", async (req, res) => {
    let { product, quantity } = req.body;

    let inv = await inventoryModel.findOne({ product });

    if (!inv) return res.status(404).send("Inventory not found");

    inv.stock += quantity;

    await inv.save();

    res.send(inv);
});

router.post("/remove-stock", async (req, res) => {
    let { product, quantity } = req.body;

    let inv = await inventoryModel.findOne({ product });

    if (!inv) return res.status(404).send("Inventory not found");

    if (inv.stock < quantity)
        return res.status(400).send("Not enough stock");

    inv.stock -= quantity;

    await inv.save();

    res.send(inv);
});

router.post("/reservation", async (req, res) => {
    let { product, quantity } = req.body;

    let inv = await inventoryModel.findOne({ product });

    if (!inv) return res.status(404).send("Inventory not found");

    if (inv.stock < quantity)
        return res.status(400).send("Not enough stock");

    inv.stock -= quantity;
    inv.reserved += quantity;

    await inv.save();

    res.send(inv);
});

router.post("/sold", async (req, res) => {
    let { product, quantity } = req.body;

    let inv = await inventoryModel.findOne({ product });

    if (!inv) return res.status(404).send("Inventory not found");

    if (inv.reserved < quantity)
        return res.status(400).send("Not enough reserved");

    inv.reserved -= quantity;
    inv.soldCount += quantity;

    await inv.save();

    res.send(inv);
});

module.exports = router;