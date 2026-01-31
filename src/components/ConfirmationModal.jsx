import React from "react";

const ConfirmationModal = ({
  isOpen = false,
  message = "Вы уверены, что хотите выполнить это действие?",
  confirmText = "Да",
  cancelText = "Нет",
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="confirmation__modal">
        <div className="confirmation__modal-content">
          <h4 className="confirmation__modal-message text-start mb-50">
            {message}
          </h4>
          <div className="confirmation__modal-actions">
            <button className="button button--border-white" onClick={onCancel}>
              {cancelText}
            </button>
            <button className="button" onClick={onConfirm}>
              {confirmText}
            </button>
          </div>
        </div>
      </div>
      <div className="overlay confirmation__overlay" onClick={onCancel} />
    </>
  );
};

export default ConfirmationModal;
