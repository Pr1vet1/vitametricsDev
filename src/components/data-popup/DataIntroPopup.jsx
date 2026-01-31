import React from "react";

const DataIntroPopup = ({ onLater, onFill }) => {
  return (
    <div className="data__popup">
      <div className="data__top">
        <h4 className="data__top-title fw-bold text-center mb-50">
          Поздравляем с началом пути!
        </h4>
        <img src="/assets/images/decor/data-decor1.svg" alt="" />
      </div>
      <div className="data__bottom">
        <p className="data__bottom-title fw-bold text-center mb-20">
          Давайте создадим вашу точку отсчёта
        </p>
        <p className="data__bottom-text text-center mb-40">
          Первая запись — самый важный шаг. Она станет точкой отсчёта, от
          которой вы увидите весь свой прогресс.
        </p>
        <div className="data__bottom-nav">
          <button className="button button--border-white" onClick={onLater}>
            Сделаю позже
          </button>
          <button className="button" onClick={onFill}>
            Заполнить данные
          </button>
        </div>
      </div>
    </div>
  );
};
export default DataIntroPopup;
