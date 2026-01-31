import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const MainChart = () => {
  const data = [
    { name: "Самочувствие", value: 70, color: "#94D857" },
    { name: "Боли", value: 20, color: "#465FDA" },
    { name: "Негодование", value: 10, color: "#FF5252" },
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
              innerRadius={50}
              outerRadius={100}
              paddingAngle={0}
              dataKey="value"
              startAngle={90}
              endAngle={450}
              labelLine={false}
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

export default MainChart;
