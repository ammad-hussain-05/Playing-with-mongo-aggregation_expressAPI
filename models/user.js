const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
     type: String, 
     required: true 
    },
  age: {
     type: Number,
     required: true 
    },
  gender: {
     type: String, 
     enum: ["male", "female"], 
     required: true 
    },
  city: {
     type: String, 
     required: true 
    },
  salary: {
     type: Number, 
     required: true 
    }
   },
   { 
    timestamps: true
   });

module.exports = mongoose.model("User", userSchema);

