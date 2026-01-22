import { useEffect, useState } from "react";
import "./App.css";
import ExpenseForm from "./components/ExpenseForm.jsx";
import axios from "axios";

function App() {
  const [expenses, setExpenses] = useState([]);

  const [showExpenseForm, setShowExpenseForm] = useState(false);

  const getExpenses = async () => {
    try {
      const response = await axios.get("http://localhost:3000/expenses");
      setExpenses(response.data);
    } catch (error) {
      alert("Error fetching expenses:");
      console.error(error);
    }
  };

  const deleteExpenses = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/expenses/${id}`);
      getExpenses();
    } catch (error) {
      alert("Error deleting expenses:");
      console.error(error);
    }
  };

  useEffect(() => {
    getExpenses();
  }, []);

  return (
    <div className="App">
      <header className="header">
        <h1>Budgify - Expense Tracker</h1>
        <p>Your smart path to financial freedom</p>
        {!showExpenseForm && (
          <button className="btn" onClick={() => setShowExpenseForm(true)}>
            +Add Expense
          </button>
        )}
      </header>
      {showExpenseForm && (
        <ExpenseForm onCancel={() => setShowExpenseForm(false)} />
      )}
      <section className="expense-list">
        <h2>📊 Tracked Expenses</h2>
        <div className="expense-grid">
          {expenses.map((expense, index) => (
            <div key={index} className="expense-card">
              <div className="expense-header">
                <h3>{expense.title}</h3>
                <div className="icon-buttons">
                  <button className="icon-btn" title="Edit">
                    ✏️
                  </button>
                  <button
                    className="icon-btn"
                    title="Delete"
                    onClick={() => deleteExpenses(expense._id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <p className="amount">₹{expense.amount}</p>
              <p className="date">
                {new Date(expense.date).toLocaleDateString()}
              </p>
              <span className="tag">{expense.category}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
