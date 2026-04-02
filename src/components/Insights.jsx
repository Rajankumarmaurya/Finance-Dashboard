export default function Insights({ highestCategory, totalTransactions }) {
  return (
    <div style={{ marginTop: 30, padding: 20, border: "1px solid #ccc" }}>
      <h2>Insights</h2>
      <p>Highest expense category: {highestCategory}</p>
      <p>Total transactions: {totalTransactions}</p>
    </div>
  );
}
