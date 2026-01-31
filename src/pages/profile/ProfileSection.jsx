import React, { useState } from "react";

const ProfileSection = () => {
  const [isEmailNotification, setEmailNotification] = useState(false);

  const toggleEmailNotification = () => {
    setEmailNotification(!isEmailNotification);
  };
  const [formData, setFormData] = useState({
    login: "",
    password: "",
    fullName: "",
    email: "",
    age: "",
    height: "",
    weight: "",
  });

  const profileFields = [
    { id: "login", label: "Логин", placeholder: "Ваш логин", type: "text" },
    {
      id: "password",
      label: "Пароль",
      placeholder: "Ваш пароль",
      type: "password",
    },
    {
      id: "fullName",
      label: "Полное имя",
      placeholder: "Ваше ФИО",
      type: "text",
    },
    {
      id: "email",
      label: "Электронная почта",
      placeholder: "Ваша электронная почта",
      type: "email",
    },
  ];

  const parameterFields = [
    {
      id: "age",
      label: "Возраст",
      placeholder: "Ваш возраст",
      type: "number",
    },
    {
      id: "height",
      label: "Рост",
      placeholder: "Ваш рост (см)",
      type: "number",
    },
    {
      id: "weight",
      label: "Веc тела",
      placeholder: "Ваш вес тела (кг)",
      type: "number",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <>
      <section className="profile__data pb-50 pt-50">
        <div className="container">
          <h4 className="profile__title mb-40">Данные профиля</h4>
          <div className="profile__data-content">
            <div className="input__data">
              {profileFields.map((field) => (
                <div key={field.id} className="input__content">
                  <label
                    htmlFor={field.id}
                    className="input__content-label text-small"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    className="input__content-input"
                    placeholder={field.placeholder}
                    value={formData[field.id]}
                    onChange={handleInputChange}
                    aria-label={field.label}
                  />
                </div>
              ))}
              <div className="profile__notification d-flex switch-content">
                <p className="profile__notification-text text-small">
                  Получать рассылку сообщений по электронной почте
                </p>
                <button
                  className={`profile__button switch-btn ${isEmailNotification ? "active" : ""}`}
                  onClick={toggleEmailNotification}
                  aria-checked={isEmailNotification}
                  type="button"
                ></button>
              </div>
            </div>
            <div className="profile__photo">
              <p className="profile__photo-title">Изображение профиля</p>
              <div className="profile__photo-container">
                <div className="profile__photo-overlay">
                  <img src="/assets/images/icons/camera-icon.svg" alt="" />
                </div>
                <img src="/assets/images/icons/user-icon.svg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="parameters pb-160">
        <div className="container">
          <h4 className="profile__title mb-40">Параметры</h4>
          <div className="profile__data-content">
            <div className="input__data">
              {parameterFields.map((field) => (
                <div key={field.id} className="input__content">
                  <label
                    htmlFor={`param-${field.id}`}
                    className="input__content-label text-small"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`param-${field.id}`}
                    name={field.id}
                    type={field.type}
                    className="input__content-input"
                    placeholder={field.placeholder}
                    value={formData[field.id]}
                    onChange={handleInputChange}
                    aria-label={field.label}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="profile__actions mt-80">
            <button className="button" type="button">
              Сохранить изменения
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
export default ProfileSection;
