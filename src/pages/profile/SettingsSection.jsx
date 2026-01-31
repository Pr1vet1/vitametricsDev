import React, { useState, useEffect } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import DataFlow from "../../components/data-popup/DataFlow";
import {
  disableBodyScroll,
  enableBodyScroll,
  clearAllBodyScrollLocks,
} from "body-scroll-lock";

const SettingsSection = () => {
  const [showDataFlow, setShowDataFlow] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDarkTheme = theme === "dark";

  const [isSimplifiedCharts, setSimplifiedCharts] = useState(false);
  const [isAddNotification, setAddNotification] = useState(false);

  const toggleSimplifiedCharts = () => {
    setSimplifiedCharts(!isSimplifiedCharts);
  };
  const toggleAddNotification = () => {
    setAddNotification(!isAddNotification);
  };

  useEffect(() => {
    if (showDataFlow) {
      disableBodyScroll(document.body, {});
    } else {
      enableBodyScroll(document.body);
    }

    return () => {
      clearAllBodyScrollLocks();
    };
  }, [showDataFlow]);

  const handleDataComplete = () => {
    setShowDataFlow(false);
    enableBodyScroll(document.body);
  };

  const handleDataSkip = () => {
    enableBodyScroll(document.body);
    setShowDataFlow(false);
  };

  return (
    <>
      {showDataFlow && (
        <DataFlow
          mode="settings"
          onComplete={handleDataComplete}
          onClose={() => setShowDataFlow(false)}
          onSkip={handleDataSkip}
        />
      )}
      <section className="general pb-50 pt-50">
        <div className="container">
          <h4 className="profile__title mb-40">Общие настройки</h4>
          <div className="general__theme switch-content mb-40">
            <p className="general__theme-text ">
              {isDarkTheme
                ? "Темная тема оформления"
                : "Светлая тема оформления"}
            </p>
            <button
              className={`general__button switch-btn ${isDarkTheme ? "active" : ""}`}
              onClick={toggleTheme}
              aria-checked={isDarkTheme}
              type="button"
            ></button>
          </div>
          <div className="general__simplified switch-content">
            <p className="general__simplified-text">Упрощенный вид диаграмм</p>
            <button
              className={`general__button switch-btn ${isSimplifiedCharts ? "active" : ""}`}
              onClick={toggleSimplifiedCharts}
              aria-checked={isSimplifiedCharts}
              type="button"
            ></button>
          </div>
        </div>
      </section>
      <section className="data pb-50">
        <div className="container">
          <h4 className="profile__title mb-40">Настройки данных</h4>
          <button
            className="button data__button"
            type="button"
            onClick={() => setShowDataFlow(true)}
          >
            Ввести данные
          </button>
          <div className="data__notification d-flex switch-content">
            <p className="data__notification-text text-small">
              Включить ежедневные напоминания ввода данных
            </p>
            <button
              className={`general__button switch-btn ${isAddNotification ? "active" : ""}`}
              onClick={toggleAddNotification}
              aria-checked={isAddNotification}
              type="button"
            ></button>
          </div>
        </div>
      </section>
      <section className="delete pb-160">
        <div className="container">
          <h4 className="profile__title profile__title--red mb-20">
            Удаление аккаунта
          </h4>
          <p className="delete__text text-small mb-40">
            После удаления аккаунта восстановить его будет невозможно.
            Пожалуйста, убедитесь в своем решении.
          </p>
          <button className="button button--border-red" type="button">
            Удалить аккаунт
          </button>
        </div>
      </section>
    </>
  );
};
export default SettingsSection;
