import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
  },

  amount: {
    type: Number,
  },
  date: {
    type: Date,
  },
  category: {
    type: String,
  },
});

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;
