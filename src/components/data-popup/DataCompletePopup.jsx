import React from "react";

const DataCompletePopup = ({ onStart}) => {
  return (
    <div className="data__popup">
      <div className="data__top">
        <h4 className="data__top-title fw-bold text-center mb-50">
          Отлично, всё готово!
        </h4>
        <img src="/assets/images/decor/data-decor2.svg" alt="" />
      </div>
      <div className="data__bottom">
        <p className="data__bottom-title text-center mb-40">
          Теперь на главной странице живёт ваш персональный показатель. Завтра,
          внеся новые данные, вы увидите, как он изменится
        </p>
        <p className="data__bottom-text text--green fw-bold text-center mb-15">
          Совет на сегодня
        </p>
        <p className="data__bottom-text text-center mb-60">
          Обратите внимание на то, что вы чувствуете через пару часов. Это
          поможет точнее оценивать себя завтра
        </p>
        <div className="data__bottom-nav">
          <button className="button button--center" onClick={onStart}>
            Начать работу
          </button>
        </div>
      </div>
    </div>
  );
};
export default DataCompletePopup;