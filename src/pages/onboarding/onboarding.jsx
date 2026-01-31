import React, { useState, useEffect } from "react";
import {
  disableBodyScroll,
  enableBodyScroll,
  clearAllBodyScrollLocks,
} from "body-scroll-lock";
import { Link, useNavigate, useLocation } from "react-router-dom";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ThemeImage from "../../components/ThemeImage";
import { useTheme } from "../../contexts/ThemeContext";

const Onboarding = () => {
  const { theme, toggleTheme } = useTheme();

  const [isHeaderFixed, setIsHeaderFixed] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  const [isLoginFormOpen, setIsLoginFormOpen] = useState(false);
  const [isRegisterFormOpen, setIsRegisterFormOpen] = useState(false);

  const openLoginForm = () => {
    setIsLoginFormOpen(true);
    setIsRegisterFormOpen(false);
  };

  const openRegisterForm = () => {
    setIsRegisterFormOpen(true);
    setIsLoginFormOpen(false);
  };

  const closeForms = () => {
    setIsLoginFormOpen(false);
    setIsRegisterFormOpen(false);
  };
  const switchToRegister = () => {
    setIsLoginFormOpen(false);
    setIsRegisterFormOpen(true);
  };

  const switchToLogin = () => {
    setIsRegisterFormOpen(false);
    setIsLoginFormOpen(true);
  };

  (useEffect(() => {
    if (isLoginFormOpen || isRegisterFormOpen) {
      disableBodyScroll(document.body);
    } else {
      enableBodyScroll(document.body);
    }

    return () => {
      clearAllBodyScrollLocks();
    };
  }),
    [isLoginFormOpen, isRegisterFormOpen]);

  useEffect(() => {
    const scroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > 100) {
        setIsHeaderFixed(true);
      } else if (currentScroll < 50) {
        setIsHeaderFixed(false);
      }
      if (currentScroll < lastScroll && currentScroll > 100) {
        setIsHeaderFixed(true);
      }
      setLastScroll(currentScroll);
    };
    window.addEventListener("scroll", scroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", scroll);
    };
  }, [lastScroll]);
	

  const stats = [
    { number: "1000+", text: "часов сэкономлено на анализе" },
    { number: "4.9/5", text: "оценка доверия" },
    { number: "94%", text: "видят прогресс за месяц" },
  ];

  const progressItems = [
    {
      title: "Визуальная аналитика",
      text: "Ваше самочувствие в понятных графиках. Больше не нужно гадать",
      className: "",
    },
    {
      title: "Контекст сравнения",
      text: "Смотрите средние показатели по сообществу",
      className: "progress__list-item--green",
      image: "/assets/images/decor/progress-decor1.svg",
    },
    {
      title: "Умные советы",
      text: "Персональные рекомендации на основе ваших данных",
      className: "progress__list-item--green",
      image: "/assets/images/decor/progress-decor2.svg",
    },
    {
      title: "Личный дневник",
      text: "Записывайте мысли и наблюдения в безопасном пространстве",
      className: "",
    },
  ];

  const steps = [
    {
      number: 1,
      image: "/assets/images/decor/step-decor1.jpg",
      title: "Выберите сферу",
      text: "На VitaMetrics нет лишнего — только то, что релевантно вам прямо сейчас",
    },
    {
      number: 2,
      image: "/assets/images/decor/step-decor2.jpg",
      title: "Оцените параметры",
      text: "Честность с собой — ключ к точной аналитике",
    },
    {
      number: 3,
      image: "/assets/images/decor/step-decor3.jpg",
      title: "Получите картину",
      text: "Цифры обретают форму. Ваше состояние — больше не абстракция",
    },
    {
      number: 4,
      image: "/assets/images/decor/step-decor4.jpg",
      title: "Анализируйте и действуйте",
      text: "От анализа — к конкретным улучшающим действиям",
    },
  ];

  const conclusionItems = [
    {
      image: "/assets/images/decor/description-img1.png",
      text: "Ежедневный 2-минутный чекап создаёт не статистику, а уникальную карту вашего благополучия во времени",
    },
    {
      image: "/assets/images/decor/description-img2.png",
      text: "VitaMetrics помогает выделить 3-4 ключевых параметра за раз, не распыляясь",
    },
    {
      image: "/assets/images/decor/description-img3.png",
      text: "Сравнение с обезличенными средними показателями пользователей — способ понять свою норму и найти точки роста",
    },
  ];

  return (
    <div className="onboarding-wrapper">
      <LoginForm
        isOpen={isLoginFormOpen}
        onClose={closeForms}
        onSwitchToRegister={switchToRegister}
      />
      <RegisterForm
        isOpen={isRegisterFormOpen}
        onClose={closeForms}
        onSwitchToLogin={switchToLogin}
      />
      {(isLoginFormOpen || isRegisterFormOpen) && (
        <div className="overlay" onClick={closeForms}></div>
      )}
      <header
        className={`header header--onboarding ${isHeaderFixed ? "header--fixed" : ""}`}
      >
        <div className="container container--onboarding">
          <div className="header__inner">
            <div className="header__logo">
              <ThemeImage name="logo-icon" alt="VitaMetrics" folder="decor" />
            </div>
            <nav className="header__nav d-flex">
              <button className="button" type="button" onClick={openLoginForm}>
                Войти
              </button>
              <button
                className="button button--border-white"
                type="button"
                onClick={openRegisterForm}
              >
                Зарегистрироваться
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="main__theme">
          <button className="main__theme-btn" onClick={toggleTheme}>
            <ThemeImage name="theme-icon" alt="VitaMetrics" folder="decor" />
          </button>
        </div>
        <section className="principal">
          <div className="container container--onboarding">
            <div className="information">
              <h1 className="information__title mb-40">
                Здоровье — это не цель, а образ жизни. Начните его отслеживать
              </h1>

              <h4 className="information__text mb-15">
                Превратите интуитивные ощущения в объективные данные
              </h4>

              <h4 className="information__text mb-40">
                Наша платформа — это ваше зеркало прогресса, которое показывает,
                как ежедневные привычки складываются в картину здоровья
              </h4>

              <button
                className="button button--with-arrow mb-50"
                type="button"
                onClick={openRegisterForm}
              >
                Начать прямо сейчас
                <img
                  className="button__img"
                  src="/assets/images/icons/arrow-next.svg"
                  alt="Стрелка"
                />
              </button>

              <ul className="information__statistic">
                {stats.map((stat, index) => (
                  <li key={index} className="statistic__item">
                    <h1 className="statistic__item-number">{stat.number}</h1>
                    <p className="statistic__item-text">{stat.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="progress pt-160 pb-160">
          <div className="container container--onboarding">
            <h2 className="progress__title text-center mb-80">
              4 ключевых столпа вашего
              <span className="progress__title--green h2">прогресса</span>
            </h2>

            <ul className="progress__list d-grid">
              {progressItems.map((item, index) => (
                <li
                  key={index}
                  className={`progress__list-item ${item.className}`}
                >
                  <div className="progress__list-content">
                    <h3 className="content__title mb-50">{item.title}</h3>
                    <h3 className="content__text">{item.text}</h3>
                  </div>
                  {item.image && (
                    <img
                      className="progress__list-img"
                      src={item.image}
                      alt={item.title}
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="work pt-160 pb-160">
          <div className="container container--onboarding">
            <div className="work__title text-center mb-80">
              <h2>Как это работает? Старт за 2 минуты</h2>
            </div>

            <div className="work__steps">
              <div className="work__steps-top d-flex mb-60">
                {steps.map((step) => (
                  <div key={step.number} className="work__steps-number">
                    <h2 className="steps-number">{step.number}</h2>
                  </div>
                ))}
              </div>

              <ul className="work__steps__list">
                {steps.map((step) => (
                  <li key={step.number} className="work__steps-item">
                    <img src={step.image} alt={step.title} />
                    <div className="steps__item-content">
                      <h3 className="steps__item-title">{step.title}</h3>
                      <p className="steps__item-text">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="conclusion pt-160 pb-160">
          <div className="container container--onboarding">
            <h2 className="conclusion__title text-center mb-40">
              Осознанность через цифры
            </h2>

            <h3 className="conclusion__text text-center">
              Мы верим, что регулярная самооценка и визуализация данных — это не
              контроль, а ключ к диалогу с собственным телом и разумом
            </h3>

            <ul className="conclusion__list mt-80">
              {conclusionItems.map((item, index) => (
                <li key={index} className="conclusion__list-item">
                  <img
                    src={item.image}
                    alt=""
                    className="conclusion__list-img"
                  />
                  <h4 className="conclusion__list-description mt-60">
                    {item.text}
                  </h4>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container container--onboarding">
          <ul className="footer__list">
            <li className="footer__list-item item-logo">
              <ThemeImage name="logo-icon" alt="VitaMetrics" folder="decor" />
              <p className="footer__list-description mt-20">
                ©VitaMetrics (2026) Все права защищены.
              </p>
            </li>

            <li className="footer__list-item">
              <div className="footer__list-links">
                <a href="#" className="footer__link">
                  Политика конфиденциальности
                </a>
                <a href="#" className="footer__link">
                  Пользовательское соглашение
                </a>
                <a href="#" className="footer__link">
                  Контакты
                </a>
              </div>

              <div className="footer__list-contacts">
                <p className="footer__contacts">Тел: +7 (000) 000-00-00</p>
                <p className="footer__contacts">Адрес: ул. Пушкина, 50А</p>
                <div className="footer__contacts socials">
                  <a href="#" className="socials__link">
                    <svg className="socials__link-svg">
                      <use href="/assets/images/icons/socials-icons.svg#vk-icon"></use>
                    </svg>
                  </a>
                  <a href="#" className="socials__link">
                    <svg className="socials__link-svg">
                      <use href="/assets/images/icons/socials-icons.svg#tg-icon"></use>
                    </svg>
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
};

export default Onboarding;
