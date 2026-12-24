// index.js - Week 5 Express REST API
// Ankesh Yadav | 3226479 | Lab Group 24
const express = require("express");
const fs = require("fs");
const mongoose = require("mongoose");
const db = require("./memberService");

const app = express();
const PORT = 5065;
const MONGO_URI = "mongodb://127.0.0.1:27019/YadavWeek5";

app.use(express.urlencoded({ extended: true }));   // reads form data into req.body
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB (YadavWeek5)"))
  .catch(err => console.log("MongoDB error:", err.message));

// ---- Exercise 1: hello route ----
app.get("/", (req, res) => {
  res.send("Hello from Ankesh's Express app - go to /routes to see every link");
});

// list of all routes so they are easy to test
app.get("/routes", (req, res) => {
  const links = ["/about", "/users/33/books/123", "/GetStudents", "/GetStudent/2", "/studentinfo",
    "/Showform", "/persons", "/members/load-sample", "/members/women-over-30", "/members/total",
    "/members/raise/Leeds/200", "/members/remove-older-than/60"];
  res.send("<h2>Ankesh's routes</h2>" + links.map(l => `<p><a href="${l}">${l}</a></p>`).join(""));
});

// ---- Exercise 2: more routes and URL parameters ----
app.get("/about", (req, res) => {
  res.send("This Express app was made by Ankesh Yadav for CN5006 Week 5");
});

app.get("/users/:userId/books/:bookId", (req, res) => {
  res.send(req.params);
});

// ---- Exercise 3: reading Students.json with fs ----
app.get("/GetStudents", (req, res) => {
  fs.readFile(__dirname + "/Students.json", "utf8", (err, data) => {
    if (err) return res.status(500).json({ status: false, message: "Could not read file" });
    res.json({ status: true, method: req.method, total: JSON.parse(data).length, students: JSON.parse(data) });
  });
});

app.get("/GetStudent/:id", (req, res) => {
  fs.readFile(__dirname + "/Students.json", "utf8", (err, data) => {
    if (err) return res.status(500).json({ status: false, message: "Could not read file" });
    const student = JSON.parse(data).find(s => s.id === Number(req.params.id));
    if (!student) return res.status(404).json({ status: false, message: "No student with id " + req.params.id });
    res.json({ status: true, student });
  });
});

// ---- POST method with the student form ----
app.get("/studentinfo", (req, res) => {
  res.sendFile("StudentInfo.html", { root: __dirname });
});

app.post("/submit-data", (req, res) => {
  const qual = [].concat(req.body.Qual || []);   // one ticked box comes as text, more as a list
  res.send({
    status: true,
    message: "Form Details",
    data: {
      name: req.body.firstName + " " + req.body.lastName,
      email: req.body.email,
      age: req.body.myAge,
      gender: req.body.gender,
      qualification: qual.join(", ") || "none ticked"
    }
  });
});

// ---- MongoDB routes from the lab ----
app.get("/Showform", (req, res) => {
  res.sendFile("PersonForm.html", { root: __dirname });
});

app.post("/insertOne", async (req, res) => {
  try {
    const { name, age, gender, salary, city } = req.body;
    const result = await db.insertOne(name, age, gender, salary, city);
    res.status(201).json({ status: true, message: "Member saved", data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get("/persons", async (req, res) => {
  try {
    res.json(await db.findAll());
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// ---- Portfolio task: extra endpoints ----
app.get("/members/load-sample", async (req, res) => {
  try {
    const added = await db.insertMany();
    res.json({ status: true, message: added.length + " members added with insertMany()", names: added.map(m => m.name) });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get("/members/women-over-30", async (req, res) => {
  try {
    const women = await db.findFemalesOver30();
    res.json({ status: true, found: women.length, members: women });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get("/members/total", async (req, res) => {
  try {
    res.json({ status: true, totalMembers: await db.countDocuments() });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// the city and the amount both come from the URL
app.get("/members/raise/:city/:amount", async (req, res) => {
  try {
    const amount = Number(req.params.amount);
    if (isNaN(amount)) return res.status(400).json({ status: false, message: "Amount must be a number" });
    const r = await db.updateManyPersons(req.params.city, amount);
    res.json({ status: true, message: `£${amount} added for members in ${req.params.city}`, updated: r.modifiedCount });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get("/members/remove-older-than/:age", async (req, res) => {
  try {
    const r = await db.deleteManyPersons(Number(req.params.age));
    res.json({ status: true, message: "Members older than " + req.params.age + " removed", deleted: r.deletedCount });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.listen(PORT, () => console.log("Ankesh's API running at http://localhost:" + PORT));
