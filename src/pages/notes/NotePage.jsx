import React, { useEffect, useState, useRef } from "react";
import { useNotes } from "../../contexts/NotesContext";

const NotePage = ({ note, showMenu, onToggleMenu }) => {
  const { updateNote, deleteNote } = useNotes();
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [isEditing, setIsEditing] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
  }, [note]);

  useEffect(() => {
    if (isEditing && note) {
      const timer = setTimeout(() => {
        updateNote(note.id, { title, content });
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [title, content, isEditing, note, updateNote]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (!isEditing) setIsEditing(true);
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
    if (!isEditing) setIsEditing(true);
  };

  const handleSave = () => {
    if (note) {
      updateNote(note.id, { title, content });
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm("Вы уверены, что хотите удалить эту заметку?")) {
      deleteNote(note.id);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onToggleMenu();
      }
    };

    if (showMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showMenu, onToggleMenu]);

  if (!note) {
    return (
      <section className="note__page-main mt-50">
        <div className="container">
          <div className="note-empty">
            <p>Выберите или создайте заметку</p>
          </div>
        </div>
      </section>
    );
  }
  return (
    <>
      <section className="note__page-top">
        <div className="container">
          <div className="note__page-content">
            <input
              type="text"
              className="note__page-name"
              value={title}
              onChange={handleTitleChange}
              placeholder="Название заметки"
              onBlur={handleSave}
            />
            <button className="note__page-menu" onClick={onToggleMenu}>
              <span></span>
              <span></span>
              <span></span>
            </button>
            {showMenu && (
              <div className="note__menu" ref={menuRef}>
                <button
                  className="note__menu-save"
                  onClick={handleSave}
                  disabled={!isEditing}
                >
                  Сохранить
                </button>
                <button
                  className="note__menu-delete mt-20"
                  onClick={handleDelete}
                >
                  Удалить
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="note__page-main mt-50">
        <div className="container">
          <div className="note-editor">
            <textarea
              className="note-editor__content"
              value={content}
              onChange={handleContentChange}
              placeholder="Начните писать здесь..."
              onBlur={handleSave}
              rows={15}
            />

            <div className="note-info mt-40">
              <p className="text-small">
                Создано: {new Date(note.created_at).toLocaleString("ru-RU")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default NotePage;
