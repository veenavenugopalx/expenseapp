import React, { useState } from "react";


export default function ExpenseForm({ onAdd }) {
const [name, setName] = useState("");
const [amount, setAmount] = useState("");
const [error, setError] = useState(null);


function handleSubmit(e) {
e.preventDefault();
setError(null);


const trimmed = name.trim();
const parsed = parseFloat(amount);


if (!trimmed) return setError("Please enter a name.");
if (Number.isNaN(parsed) || !isFinite(parsed)) return setError("Please enter a valid number.");
if (parsed <= 0) return setError("Amount must be greater than zero.");


const newExpense = {
id: Date.now().toString(),
name: trimmed,
amount: parsed,
createdAt: new Date().toISOString(),
};


onAdd(newExpense);
setName("");
setAmount("");
}


return (
<form onSubmit={handleSubmit} className="form">
<div className="row">
<label>Name</label>
<input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Coffee" />
</div>


<div className="row">
<label>Amount</label>
<input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 3.50" inputMode="decimal" />
</div>


{error && <div className="error">{error}</div>}


<div className="actions">
<button type="submit" className="btn primary">Add Expense</button>
<button type="button" className="btn" onClick={() => { setName(""); setAmount(""); setError(null); }}>Clear</button>
</div>
</form>
);
}