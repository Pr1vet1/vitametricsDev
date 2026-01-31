import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const MainChartSimple = () => {
  const data = [
    { name: "Общее здоровье", value: 72, color: "#94D857" },
    { name: "empty", value: 100 - 72, color: "var(--gray-primary)" },
  ];

  const averageValue = 72;

  return (
    <div className="main__chart mb-80">
      <h3 className="main__title mb-60 fw-bold">Общее значение здоровья</h3>
      <div style={{ width: "220px", height: "220px", margin: "0 auto" }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={90}
              outerRadius={100}
              paddingAngle={0}
              dataKey="value"
              startAngle={260}
              endAngle={-80}
              labelLine={false}
              cornerRadius={10}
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
                fontSize: "32px",
                fontWeight: "bold",
              }}
            >
              {averageValue}%
            </text>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MainChartSimple;
