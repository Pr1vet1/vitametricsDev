import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = ({ isOpen, onClose, onSwitchToRegister }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ 
          email, 
          password 
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        setError(errorData.detail || 'Ошибка входа');
        return;
      }

      const data = await response.json();
      console.log('✅ Login OK:', data);
      
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user_id', data.user_id?.toString() || '1');
      localStorage.setItem('username', data.username);
      
      // ✅ ПАВНый переход
      onClose();
      setTimeout(() => {
        navigate('/sections/home', { replace: true });
      }, 300);
      
    } catch (err) {
      console.error('Login error:', err);
      setError('Ошибка сети');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal">
      <button className="modal__close" onClick={onClose}>
        <svg viewBox="0 0 22 22" fill="none" className="close-btn">
          <path 
            d="M1 1L21 21M21 1L0.999999 21" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round"
          />
        </svg>
      </button>
      <h4 className="modal__title">ВХОД</h4>
      <form onSubmit={handleSubmit} className="modal__form">
        <div className="modal__content mb-15">
          <label htmlFor="email" className="modal__content-label text-small">EMAIL</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="modal__content-input"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>
        
        <div className="modal__content">
          <label htmlFor="password" className="modal__content-label text-small">ПАРОЛЬ</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className="modal__content-input"
            placeholder="Ваш пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <p className="modal__text mt-20 mb-20 text-center">ИЛИ</p>
        <button type="button" className="button button--border-white mb-40" disabled={loading}>
          <img src="/assets/images/icons/google-icon.svg" alt="" />
          Войти с помощью Google
        </button>
        
        <button type="submit" className="button button-white mb-20" disabled={loading}>
          {loading ? 'Вход...' : 'Войти'}
        </button>
        
        {error && <p className="error text-center text-red">{error}</p>}
        
        <button
          type="button"
          className="modal__link mb-15"
          onClick={onSwitchToRegister}
          disabled={loading}
        >
          Нет аккаунта? <span className="modal__link--green">Зарегистрироваться</span>
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
