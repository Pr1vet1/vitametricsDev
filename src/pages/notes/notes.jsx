import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";  // ✅ Вернули Footer!
import NotePage from "./NotePage";
import NotesSidebar from "./NotesSidebar";
import { useNotes } from "../../contexts/NotesContext";

const Notes = () => {
  const { notes, currentNote, setCurrentNoteId, createNote } = useNotes();
  const [showMenu, setShowMenu] = useState(false);

  const handleCreateNote = async () => {
    try {
      await createNote(); // ✅ Работает с дефолтными данными
    } catch (error) {
      console.error('Не удалось создать заметку:', error);
      alert(error.message);
    }
  };

  const handleSelectNote = (noteId) => {
    setCurrentNoteId(noteId);
    setShowMenu(false);
  };

  return (
    <div className="notes-wrapper"> {/* ✅ Обертка */}
      <Header />
      
      {/* ✅ ОРИГИНАЛЬНАЯ main__grid структура */}
      <main className="main__grid main__grid--note">
        {/* ✅ Левая боковая панель */}
        <aside className="sidebar sidebar__left">
          <div className="sidebar-top">
            <div className="container">
              <button
                className="sidebar__top-button panel__button"
                onClick={handleCreateNote}
              >
                Заметка
                <svg className="panel__button--add" viewBox="0 0 18 18" fill="none">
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
          <div className="sidebar-nav mt-20">
            <div className="container">
              <NotesSidebar
                notes={notes}
                currentNoteId={currentNote?.id}
                onSelectNote={handleSelectNote}
              />
            </div>
          </div>
        </aside>

        {/* ✅ Основной контент */}
        <div className="main__grid-content">
          {currentNote ? (
            <NotePage
              note={currentNote}
              showMenu={showMenu}
              onToggleMenu={() => setShowMenu(!showMenu)}
            />
          ) : (
            <div className="main__notif text-center mt-50">
              <div className="container">
                <p>Создайте первую заметку</p>
                <button className="button mt-30" onClick={handleCreateNote}>
                  Создать заметку
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ✅ Правая боковая панель (пустая) */}
        <aside className="sidebar sidebar__right">
          <div className="sidebar-top">
            <div className="container">
              <div className="sidebar__top-empty"></div>
            </div>
          </div>
          <div className="sidebar-nav">
            <div className="container">
              <ul className="sidebar__list"></ul>
            </div>
          </div>
        </aside>
      </main>
      
      {/* ✅ Footer ПОСЛЕ main__grid */}
      <Footer />
    </div>
  );
};

export default Notes;
