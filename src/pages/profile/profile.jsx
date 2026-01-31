import React, { useState, useRef } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProfileSection from "./ProfileSection";
import SettingsSection from "./SettingsSection";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const navItems = [
    { id: "profile", label: "Профиль" },
    { id: "settings", label: "Настройки" },
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  const activeContent = () => {
    switch (activeTab) {
      case "profile":
        return <ProfileSection />;
      case "settings":
        return <SettingsSection />;
      default:
        return <ProfileSection />;
    }
  };

  return (
    <div className="profile-wrapper">
      <Header />
      <main className="main__grid">
        <aside className="sidebar">
          <div className="container">
            <nav className="sidebar__nav" aria-label="Навигация профиля">
              <ul className="sidebar__list">
                {/* ✅ keys уже есть */}
                {navItems.map((item) => (
                  <li key={item.id} className="sidebar__list-item">
                    <button
                      className={`panel__button text-body ${activeTab === item.id ? "active" : ""}`}
                      onClick={() => handleTabClick(item.id)}
                      aria-current={activeTab === item.id ? "page" : undefined}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>
        <div className="main__content">{activeContent()}</div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
