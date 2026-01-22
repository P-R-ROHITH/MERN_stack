import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import Expense from "./models/expenseModel.js";
import cors from "cors";

dotenv.config();

connectDB();

//const express = require("express");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/rohith", (req, res) => {
  res.send("Hello world!");
});

app.post("/expenses", async (req, res) => {
  console.log("Received request body:", req.body);

  const createdExpense = await Expense.create({
    title: req.body.title,
    category: req.body.category,
    amount: req.body.amount,
    date: req.body.date,
  });

  console.log("Created expense:", createdExpense);
  res.json(createdExpense);
});

app.get("/expenses", async (req, res) => {
  const expenses = await Expense.find({});
  console.log(expenses);
  res.json(expenses);
});

app.delete("/expenses/:id", async (req, res) => {
  console.log(req.params.id);
  const deletedExpense = await Expense.findByIdAndDelete(req.params.id);
  console.log(deletedExpense);
  res.json(deletedExpense);
});

const server = app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

server.on("error", (error) => {
  console.error("Server error:", error);
});
