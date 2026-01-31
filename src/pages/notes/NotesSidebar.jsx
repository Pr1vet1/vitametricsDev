import React from "react";

const NotesSidebar = ({ notes, currentNoteId, onSelectNote }) => {
  if (notes.length === 0) {
    return (
      <ul className="sidebar__list">
        <li className="sidebar__list-item">
          <div className="sidebar__empty text-center">
            <p className="text-small">Нет заметок </p>
          </div>
        </li>
      </ul>
    );
  }

  return (
    <ul className="sidebar__list">
      {notes.map((note) => (
        <li key={note.id} className="sidebar__list-item">
          <button
            className={`sidebar__list-button panel__button ${
              note.id === currentNoteId ? "active" : ""
            }`}
            onClick={() => onSelectNote(note.id)}
          >
            <div className="note-preview">
              <h4 className="note-preview__title">
                {note.title?.length > 10
                  ? note.title.substring(0, 10) + "..."
                  : note.title || "Заметка"}
              </h4>
              <p className="note-preview__date text-small color--green">
                {new Date(note.updated_at || note.created_at).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "short",
                })}
              </p>
              {note.content && (
                <p className="note-preview__excerpt text-small">
                  {note.content.length > 16
                    ? note.content.substring(0, 16) + "..."
                    : note.content}
                </p>
              )}
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
};

export default NotesSidebar;
