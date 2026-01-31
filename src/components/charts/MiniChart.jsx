import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const MiniChart = ({
  title = "Показатель",
  value = 50,
  color = "#94D857",
  size = 150,
}) => {
  const data = [
    { name: "filled", value: value, color: color },
    { name: "empty", value: 100 - value, color: "var(--gray-primary)" },
  ];

  return (
    <div className="mini-chart">
      <p className="mini-chart__title text-center mb-30">{title}</p>

      <div style={{ width: size, height: size, margin: "0 auto" }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={0}
              dataKey="value"
              startAngle={90}
              endAngle={450}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>

            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--accent-color)"
              style={{
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              {value}%
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MiniChart;
