import React from "react";


export default function ExpenseList({ expenses, onDelete }) {
if (!expenses || expenses.length === 0) {
return <div className="empty">No expenses yet. Add one above.</div>;
}


return (
<ul className="list">
{expenses.map((e) => (
<li key={e.id} className="listItem">
<div>
<div className="itemName">{e.name}</div>
<div className="itemMeta">{new Date(e.createdAt).toLocaleString()}</div>
</div>


<div className="itemRight">
<div className="amount">₹ {Number(e.amount).toFixed(2)}</div>
<button className="btn del" onClick={() => onDelete(e.id)}>Delete</button>
</div>
</li>
))}
</ul>
);
}