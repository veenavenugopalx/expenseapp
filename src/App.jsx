import React, { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { loadExpenses, saveExpenses } from "./utils/storage";
import "./index.css";


export default function App() {
const [expenses, setExpenses] = useState([]);


// Load once
useEffect(() => {
const loaded = loadExpenses();
if (loaded) setExpenses(loaded);
}, []);


// Save when expenses change
useEffect(() => {
saveExpenses(expenses);
}, [expenses]);


function addExpense(exp) {
setExpenses((prev) => [exp, ...prev]);
}


function deleteExpense(id) {
setExpenses((prev) => prev.filter((e) => e.id !== id));
}


const total = expenses.reduce((s, e) => s + Number(e.amount), 0);


return (
<div className="page">
<div className="card">
<h1>Expense Tracker</h1>
<ExpenseForm onAdd={addExpense} />


<div className="summary">
<div>
<div className="muted">Total</div>
<div className="total">₹ {total.toFixed(2)}</div>
</div>
<div className="muted">{expenses.length} item{expenses.length !== 1 ? 's' : ''}</div>
</div>


<ExpenseList expenses={expenses} onDelete={deleteExpense} />


<div className="footer">Data saved in localStorage.</div>
</div>
</div>
);
}