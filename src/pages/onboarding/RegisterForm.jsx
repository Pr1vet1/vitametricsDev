import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterForm = ({ isOpen, onClose, onSwitchToLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "", email: "", password: "", confirmPassword: ""
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/auth/register', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        setError(errorData.detail || 'Ошибка регистрации');
        return;
      }

      const data = await response.json();
      console.log('✅ Register OK:', data);
      
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user_id', data.user_id?.toString() || '1');
      localStorage.setItem('username', data.username);
      
      onClose(); 
      navigate('/sections/home', { replace: true });
      
    } catch (err) {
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
      <h4 className="modal__title">РЕГИСТРАЦИЯ</h4>
      <form onSubmit={handleSubmit} className="modal__form">
        <div className="modal__content mb-15">
          <label htmlFor="username" className="modal__content-label text-small">ИМЯ</label>
          <input
            id="username"
            type="text"
            className="modal__content-input"
            placeholder="Ваше имя"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
            disabled={loading}
          />
        </div>
        
        <div className="modal__content mb-15">
          <label htmlFor="email" className="modal__content-label text-small">EMAIL</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="modal__content-input"
            placeholder="example@mail.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            disabled={loading}
          />
        </div>
        
        <div className="modal__content mb-15">
          <label htmlFor="password" className="modal__content-label text-small">ПАРОЛЬ</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className="modal__content-input"
            placeholder="Минимум 6 символов"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            disabled={loading}
          />
        </div>
        
        <div className="modal__content">
          <label htmlFor="confirmPassword" className="modal__content-label text-small">ПОДТВЕРЖДЕНИЕ</label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            className="modal__content-input"
            placeholder="Повторите пароль"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            required
            disabled={loading}
          />
        </div>

        <button type="submit" className="button button-white mb-20" disabled={loading}>
          {loading ? 'Регистрация...' : 'Зарегистрироваться'}
        </button>
        
        {error && <p className="error text-center text-red">{error}</p>}
        
        <button
          type="button"
          className="modal__link mb-15"
          onClick={onSwitchToLogin}
          disabled={loading}
        >
          Есть аккаунт? <span className="modal__link--green">Войти</span>
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;
