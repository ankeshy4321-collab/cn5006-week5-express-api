// models/Member.js - schema and model (same as Week 4)
// Ankesh Yadav | 3226479 | Lab Group 24
const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  age:    { type: Number, min: 16 },
  gender: String,
  salary: Number,
  city:   { type: String, default: "Not given" }   // new field added for the portfolio task
});

// Mongoose turns "Member" into a collection called members
module.exports = mongoose.model("Member", memberSchema);
