import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import ThemeImage from "./ThemeImage";

const Header = () => {
  const { theme, toggleTheme, setTheme } = useTheme();
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [username, setUsername] = useState('Гость');  // ✅ ИЗ БД!
  const [loading, setLoading] = useState(true);      // ✅ Скелетон

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const themeButtonRef = useRef(null);
  const themeMenuRef = useRef(null);

  // ✅ Загрузка пользователя ИЗ БД через /auth/me
  const fetchUserProfile = async () => {
    const savedUsername = localStorage.getItem('username');
    const token = localStorage.getItem('token');
    
    // ✅ localStorage приоритет (быстрее)
    if (savedUsername) {
      setUsername(savedUsername);
      setLoading(false);
      return;
    }
    
    // ✅ Нет токена = Гость
    if (!token) {
      setUsername('Гость');
      localStorage.setItem('username', 'Гость');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const userData = await response.json();
        const displayName = userData.username || userData.email || 'Пользователь';
        setUsername(displayName);
        localStorage.setItem('username', displayName);  // ✅ КЕШ
      } else {
        // 401/404 = Гость
        setUsername('Гость');
        localStorage.setItem('token', 'jwt-guest');
        localStorage.setItem('username', 'Гость');
      }
    } catch (error) {
      console.error('Ошибка /auth/me:', error);
      setUsername('Гость');
      localStorage.setItem('token', 'jwt-guest');
    } finally {
      setLoading(false);  // ✅ ВСЕГДА!
    }
  };

  // ✅ Загрузка при монтировании
  useEffect(() => {
    fetchUserProfile();
  }, []);

  // ✅ Закрытие меню при клике вне
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }

      if (
        themeMenuRef.current &&
        !themeMenuRef.current.contains(event.target) &&
        themeButtonRef.current &&
        !themeButtonRef.current.contains(event.target)
      ) {
        setIsThemeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isThemeOpen) setIsThemeOpen(false);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleThemeMenu = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsThemeOpen(!isThemeOpen);
  };

  const handleThemeSelect = (selectedTheme) => {
    if (selectedTheme !== theme) {
      setTheme(selectedTheme);
    }
    setIsThemeOpen(false);
  };

  // ✅ Logout - ОСТАЁМСЯ НА СТРАНИЦЕ!
  const handleLogout = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('user_id');
    localStorage.removeItem('refresh_token');
    setIsMenuOpen(false);
    setUsername('Гость');
    setLoading(false);
    // ✅ НЕТ navigate("/onboarding")!
  };

  // ✅ Скелетон загрузки
  if (loading) {
    return (
      <header className="header">
        <div className="container">
          <div className="header__inner">
            <Link to="/home" className="header__logo">
              <ThemeImage name="logo-icon" alt="VitaMetrics" folder="decor" />
            </Link>
            <div className="header__inner-menu">
              <div className="header__nav-btn loading">
                <div className="user__name-skeleton"></div>
                <div className="user__photo-skeleton"></div>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  // ✅ Header ВСЕГДА рендерится!

  const menuItems = [
    { id: "home", label: "Главная", icon: <svg className="menu__icon"><use href="/assets/images/icons/menu-icons.svg#home-icon"></use></svg>, href: "/home" },
    { id: "sections", label: "Все разделы", icon: <svg className="menu__icon"><use href="/assets/images/icons/menu-icons.svg#sections-icon"></use></svg>, href: "/sections" },
    { id: "notes", label: "Заметки", icon: <svg className="menu__icon"><use href="/assets/images/icons/menu-icons.svg#notes-icon"></use></svg>, href: "/notes" },
    { id: "profilePage", label: "Профиль", icon: <svg className="menu__icon"><use href="/assets/images/icons/menu-icons.svg#profile-icon"></use></svg>, href: "/profile" },
  ];

  const themes = [
    { id: "dark", label: "Темная", icon: <svg className="menu__icon"><use href="/assets/images/icons/menu-icons.svg#theme_dark-icon"></use></svg> },
    { id: "light", label: "Светлая", icon: <svg className="menu__icon"><use href="/assets/images/icons/menu-icons.svg#theme_light-icon"></use></svg> },
  ];

  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <Link to="/home" className="header__logo">
            <ThemeImage name="logo-icon" alt="VitaMetrics" folder="decor" />
          </Link>
          <div className="header__inner-menu">
            <button
              ref={buttonRef}
              className="header__nav-btn"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label="Меню пользователя"
              aria-haspopup="true"
            >
              {/* ✅ ИМЯ ИЗ БД! */}
              <p className="user__name fw-bold">{username}</p>
              <div className="user__photo"></div>
            </button>
            
            <div
              ref={dropdownRef}
              className={`header__dropdown ${isMenuOpen ? "active" : ""}`}
              aria-hidden={!isMenuOpen}
            >
              <div className="header__dropdown-top">
                <div className="user__photo"></div>
                <p className="user__name fw-bold">{username}</p>  {/* ✅ ИЗ БД! */}
              </div>
              
              <ul className="header__dropdown-pages">
                {menuItems.map((item) => (
                  <li key={item.id} className="header__dropdown-page">
                    <Link to={item.href} className="menu__item-nav" onClick={closeMenu}>
                      {item.icon}
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              
              <div className="header__dropdown-theme">
                <button
                  ref={themeButtonRef}
                  className="menu__item-nav fw-medium theme-button"
                  onClick={toggleThemeMenu}
                  onMouseEnter={() => setIsThemeOpen(true)}
                  aria-expanded={isThemeOpen}
                  aria-haspopup="true"
                >
                  <svg className="menu__icon">
                    <use href="/assets/images/icons/menu-icons.svg#theme-icon"></use>
                  </svg>
                  Тема оформления
                </button>
                <div
                  ref={themeMenuRef}
                  className={`dropdown__theme ${isThemeOpen ? "active" : ""}`}
                  onMouseEnter={() => setIsThemeOpen(true)}
                  onMouseLeave={() => setIsThemeOpen(false)}
                  aria-hidden={!isThemeOpen}
                >
                  {themes.map((themeItem) => (
                    <button
                      key={themeItem.id}
                      className={`dropdown__theme-item fw-medium ${
                        theme === themeItem.id ? "active" : ""
                      }`}
                      onClick={() => handleThemeSelect(themeItem.id)}
                      aria-checked={theme === themeItem.id}
                    >
                      {themeItem.icon}
                      {themeItem.label}
                      {theme === themeItem.id && (
                        <img
                          className="dropdown__theme-choice"
                          src="/assets/images/icons/choice-icon.svg"
                          alt="Выбрано"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="header__dropdown-exit">
                <button className="menu__item-nav fw-medium exit" onClick={handleLogout}>
                  <img src="/assets/images/icons/exit-icon.svg" alt="" />
                  Выйти
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
