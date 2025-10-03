import mongoose from "mongoose";

const salesSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,   //sale of product 
  },
  quantity: {
    type: Number,
    required: true,   //how much sold
  },
  price: {
    type: Number,
    required: true,   //price unit
  },
  date: {
    type: Date,
    default: Date.now, //save current date necessary
  },
});

const Sales = mongoose.model("Sales", salesSchema);

export default Sales;
