const KEY = "expenses_v1";


export function loadExpenses() {
try {
const raw = localStorage.getItem(KEY);
if (!raw) return [];
return JSON.parse(raw);
} catch (e) {
console.error("Failed to load expenses", e);
return [];
}
}


export function saveExpenses(arr) {
try {
localStorage.setItem(KEY, JSON.stringify(arr));
} catch (e) {
console.error("Failed to save expenses", e);
}
}