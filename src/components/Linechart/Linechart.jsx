import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Linechart = ({ historicalData }) => {
  if (!historicalData || !historicalData.prices) return null;

  const data = historicalData.prices.map((item) => ({
    date: new Date(item[0]).toLocaleDateString(),
    price: item[1],
  }));

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#3a80e9" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Linechart;