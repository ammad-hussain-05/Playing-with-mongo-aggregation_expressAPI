import express from "express";
import Sales from "../models/sales.js";

const router = express.Router();

// Ammad jani imp note: @route   POST /api/sales
// @desc    Add a new sale record
router.post("/", async (req, res) => {
  try {
    const { productName, quantity, price } = req.body;

    const newSale = new Sales({
      productName,
      quantity,
      price,
    });

    await newSale.save();
    res.status(201).json({ 
        message: "Sale added successfully", sale: newSale });
  } catch (error) {
    res.status(500).json({
        message: "Error adding sale", error: error.message });
  }
});

// @route   GET /api/sales
// @desc    Get all sales records
router.get("/", async (req, res) => {
  try {
    const sales = await Sales.find();
    res.status(200).json(sales);
  } catch (error) {
    res.status(500).json({
         message: "Error fetching sales", error: error.message });
  }
});

export default router;
