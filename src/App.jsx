import { useState, useMemo } from "react";
import { initialData } from "./data/data";
import SummaryCards from "./components/SummaryCards";
import Charts from "./components/Charts";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

export default function App() {
  const [transactions, setTransactions] = useState(initialData);
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  const categoryData = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      if (t.type === "expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });
    return Object.keys(map).map((key) => ({ name: key, value: map[key] }));
  }, [transactions]);

  const highestCategory = [...categoryData].sort((a, b) => b.value - a.value)[0]?.name || "N/A";

  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: "2026-04-04",
      amount: 1000,
      category: "Misc",
      type: "expense",
    };
    setTransactions([...transactions, newTx]);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Finance Dashboard</h1>

      <div style={{ margin: "20px 0" }}>
        <label style={{ marginRight: 10 }}>
          Role:
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ marginLeft: 8 }}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </label>
      </div>

      <SummaryCards income={income} expense={expense} balance={balance} />
      <Insights highestCategory={highestCategory} totalTransactions={transactions.length} />
      <Charts transactions={transactions} categoryData={categoryData} />
      <Transactions
        transactions={transactions}
        search={search}
        setSearch={setSearch}
        role={role}
        addTransaction={addTransaction}
      />
    </div>
  );
}
