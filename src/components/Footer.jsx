import React from "react";
import ThemeImage from "./ThemeImage";
const Footer = () => {
	return (
    <footer className="footer">
      <div className="container">
        <ul className="footer__list">
          <li className="footer__list-item item-logo">
            <ThemeImage name="logo-icon" alt="VitaMetrics" folder="decor" />
            <p className="footer__list-description mt-20">
              ©VitaMetrics (2026) Все права защищены.
            </p>
          </li>
          <li className="footer__list-item">
            <div className=" footer__list-links">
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
  );
};

export default Footer;