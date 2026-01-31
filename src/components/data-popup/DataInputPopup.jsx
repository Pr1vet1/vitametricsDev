import React, { useState, useEffect, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const DataInputPopup = ({
  value = 50,
  onValueChange,
  onClose,
  onBack,
  onNext,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleInputChange = (e) => {
    const newValue = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
    setInputValue(newValue);
    if (onValueChange) onValueChange(newValue);
  };

  const handleSliderChange = (e) => {
    const newValue = parseInt(e.target.value);
    setInputValue(newValue);
    if (onValueChange) onValueChange(newValue);
  };

  const handleSliderMouseDown = () => {
    setIsDragging(true);
  };

  const handleSliderMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleTouchEnd = () => setIsDragging(false);

    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("touchend", handleTouchEnd);

    return () => {
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const chartData = [
    { name: "filled", value: inputValue, color: "#FF5252" },
    { name: "empty", value: 100 - inputValue, color: "var(--gray-primary)" },
  ];

  return (
    <div className="data__popup">
      <div className="data__top">
        <button className="data__top-btn" onClick={onClose}>
          <svg viewBox="0 0 22 22" fill="none" className="close-btn">
            <path
              d="M1 1L21 21M21 1L0.999999 21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <h4 className="data__top-title fw-bold text-center mt-30 mb-50">
          Негодование
        </h4>

        <div
          style={{
            width: "200px",
            height: "200px",
            margin: "0 auto 40px",
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={100}
                paddingAngle={0}
                dataKey="value"
                startAngle={90}
                endAngle={450}
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    stroke="none"
                  />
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
                  opacity: isDragging ? 0.9 : 1,
                  transition: "opacity 0.2s ease",
                }}
              >
                {inputValue}%
              </text>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="data__bottom mt-40">
        <div className="data__input-container mb-80">
          <input
            ref={sliderRef}
            type="range"
            min="0"
            max="100"
            value={inputValue}
            onChange={handleSliderChange}
            onMouseDown={handleSliderMouseDown}
            onTouchStart={handleSliderMouseDown}
            onMouseUp={handleSliderMouseUp}
            onTouchEnd={handleSliderMouseUp}
            className="data__slider mb-20"
          />

          <div className="data__input-text">
            <input
              type="number"
              min="0"
              max="100"
              value={inputValue}
              onChange={handleInputChange}
              className="data__bottom-input"
            />
          </div>
        </div>

        <div className="data__bottom-nav">
          <button className="button button--border-white" onClick={onBack}>
            Назад
          </button>
          <button className="button" onClick={onNext}>
            Далее
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataInputPopup;
