import React from "react";
import MiniChartSimple from "./MiniChartSimple";

const MiniChartsGroupSimple = () => {
  const chartsData = [
    {
      title: "Самочувствие",
      value: 70,
      color: "#94D857",
    },
    {
      title: "Боли",
      value: 20,
      color: "#465FDA",
    },
    {
      title: "Негодование",
      value: 10,
      color: "#FF5252",
    },
  ];

  return (
    <div className="mini-charts-group">
      <h3 className="mini-charts__title text-center mb-60 fw-bold">
        Дополнительные значения
      </h3>

      <div className="mini-charts__container">
        {chartsData.map((chart, index) => (
          <div key={index} className="mini-chart__item">
            <MiniChartSimple
              title={chart.title}
              value={chart.value}
              color={chart.color}
              size={180}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MiniChartsGroupSimple;
