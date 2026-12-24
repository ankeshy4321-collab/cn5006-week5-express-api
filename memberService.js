// memberService.js - my Week 4 database functions, kept in one file
// so the Express routes in index.js can call them (like Week4Lab.js in the lab sheet)
// Ankesh Yadav | 3226479 | Lab Group 24
const Member = require("./models/Member");

// add one member (used by the form)
async function insertOne(name, age, gender, salary, city) {
  const m = new Member({ name, age, gender, salary, city: city || undefined });
  return await m.save();
}

// add a ready-made group of members
async function insertMany() {
  return await Member.insertMany([
    { name: "Priya Thapa",   age: 31, gender: "Female", salary: 3300, city: "Leeds" },
    { name: "Harry Walsh",   age: 45, gender: "Male",   salary: 4100, city: "Sheffield" },
    { name: "Anjali Karki",  age: 27, gender: "Female", salary: 2550, city: "Bristol" },
    { name: "George Bennett", age: 62, gender: "Male",  salary: 3700, city: "Sheffield" },
    { name: "Emma Collins",  age: 39, gender: "Female", salary: 3600, city: "Leeds" }
  ]);
}

async function findAll() {
  return await Member.find().select("-__v").sort({ name: 1 });
}

async function findFemalesOver30() {
  return await Member.find({ gender: "Female", age: { $gte: 30 } }).select("name age city -_id");
}

async function countDocuments() {
  return await Member.countDocuments();
}

// give everyone in one city a pay rise
async function updateManyPersons(city, amount) {
  return await Member.updateMany({ city: city }, { $inc: { salary: amount } });
}

// remove everyone older than the age given
async function deleteManyPersons(age) {
  return await Member.deleteMany({ age: { $gt: age } });
}

module.exports = { insertOne, insertMany, findAll, findFemalesOver30, countDocuments, updateManyPersons, deleteManyPersons };
