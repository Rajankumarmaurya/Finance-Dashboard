import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Charts({ transactions, categoryData }) {
  return (
    <div style={{ display: "flex", marginTop: 30 }}>
      <div style={{ width: "50%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={transactions}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ width: "50%", height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={categoryData} dataKey="value" nameKey="name">
              {categoryData.map((entry, index) => (
                <Cell key={index} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}