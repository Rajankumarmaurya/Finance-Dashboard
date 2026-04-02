export default function SummaryCards({ income, expense, balance }) {
  return (
    <div style={{ display: "flex", gap: 20 }}>
      <Card title="Balance" value={balance} />
      <Card title="Income" value={income} />
      <Card title="Expense" value={expense} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={{ padding: 20, border: "1px solid gray" }}>
      <h3>{title}</h3>
      <p>₹{value}</p>
    </div>
  );
}