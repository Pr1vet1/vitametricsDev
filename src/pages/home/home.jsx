import React, { useState, useEffect } from "react";
import {
  disableBodyScroll,
  enableBodyScroll,
  clearAllBodyScrollLocks,
} from "body-scroll-lock";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import TrainingFlow from "../../components/training/TrainingFlow";
import DataFlow from "../../components/data-popup/DataFlow";
import MainChartSimple from "../../components/chartssimple/MainChartSimple";
import MiniChartsGroupSimple from "../../components/chartssimple/MiniChartsGroupSimple";

const Home = () => {
  const [showTraining, setShowTraining] = useState(false);
  const [showDataFlow, setShowDataFlow] = useState(false);

  useEffect(() => {
    setShowTraining(true);
  }, []);

  useEffect(() => {
    if (showTraining) {
      disableBodyScroll(document.body, {});
    }

    return () => {
      clearAllBodyScrollLocks();
    };
  }, [showTraining]);
  
  useEffect(() => {
    if (!showTraining && showDataFlow) {
      disableBodyScroll(document.body, {});
    } else if (!showTraining && !showDataFlow) {
      enableBodyScroll(document.body);
    }

    return () => {
      clearAllBodyScrollLocks();
    };
  }, [showTraining, showDataFlow]);

  const handleTrainingComplete = () => {
    setShowTraining(false);
    setShowDataFlow(true);
  };

  const handleTrainingSkip = () => {
    setShowTraining(false);
    setShowDataFlow(true);
  };
  
  const handleDataSkip = () => {
    enableBodyScroll(document.body);
    setShowDataFlow(false);
  };

  return (
    <div className="home-wrapper">
      {/* Модалки поверх всего */}
      {showTraining && (
        <TrainingFlow
          onComplete={handleTrainingComplete}
          onSkip={handleTrainingSkip}
        />
      )}
      {showDataFlow && (
        <DataFlow
          mode="postTraining"
          initialValue={50}
          onClose={() => setShowDataFlow(false)}
          onSkip={handleDataSkip}
        />
      )}

      {/* ✅ Header */}
      <Header />
      
      {/* ✅ ТВОЯ ОРИГИНАЛЬНАЯ ВЕРСТКА */}
      <main className="main__grid">
        <aside className="sidebar saidebar__left">
          <div className="sidebar-top">
            <div className="container">
              <button className="sidebar__top-button panel__button">
                Добавить
                {/* ✅ SVG ТОЛЬКО strokeWidth */}
                <svg
                  className="panel__button--add"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9 1.5V16.5M16.5 9L1.5 9"
                    stroke="currentColor"
                    strokeWidth={3}      // ✅ camelCase
                    strokeLinecap="round"  // ✅ camelCase
                  />
                </svg>
              </button>
            </div>
          </div>
          <div className="sidebar-nav mt-20">
            <div className="container">
              <ul className="sidebar__list">
                <li className="sidebar__list-item">
                  <button className="sidebar__list-button panel__button">
                    Здоровье
                  </button>
                </li>
                <li className="sidebar__list-item">
                  <button className="sidebar__list-button panel__button">
                    Спорт
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* ✅ ОСНОВНОЙ КОНТЕНТ - БЕЗ style={} */}
        <div className="main__grid-content">
          <div className="main__notif text-center mt-50">
            <div className="container">
              <section className="main__carts-section pb-160">
                {/* ✅ MainChartSimple - твоя CSS Grid! */}
                <MainChartSimple />
                {/* ✅ MiniChartsGroupSimple - твоя CSS Grid! */}
                <MiniChartsGroupSimple />
              </section>
            </div>
          </div>
        </div>

        <aside className="sidebar saidebar__right">
          <div className="sidebar-top">
            <div className="container">
              <button className="sidebar__top-button panel__button">
                Добавить
                {/* ✅ SVG */}
                <svg
                  className="panel__button--add"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M9 1.5V16.5M16.5 9L1.5 9"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div className="sidebar-nav">
            <div className="container">
              <ul className="sidebar__list"></ul>
            </div>
          </div>
        </aside>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
