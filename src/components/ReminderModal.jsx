import React from "react";

const ReminderModal = ({ isOpen, onClose, onPostpone, onFillNow }) => {
  /* if (!isOpen) return null; */

  return (
    <>
      <div className="reminder__modal">
        <div className="reminder__modal-content">
          <p className="reminder__modal-title mb-30">
            Напоминание о заполнении данных
          </p>
          <div className="reminder__modal-actions">
            <button
              className="button button--border-white"
              onClick={onPostpone}
            >
              Отложить
            </button>
            <button className="button" onClick={onFillNow}>
              Заполнить сейчас
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReminderModal;
