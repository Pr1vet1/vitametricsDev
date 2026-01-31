import React, { useState } from "react";
import DataIntroPopup from "./DataIntroPopup";
import DataInputPopup from "./DataInputPopup";
import DataCompletePopup from "./DataCompletePopup";
import ConfirmationModal from "../ConfirmationModal";

const DataFlow = ({
  mode = "postTraining",
  initialValue = 78,
  onComplete,
  onClose,
  onSkip,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [dataValue, setDataValue] = useState(initialValue);
  const [showSkipConfirm, setShowSkipConfirm] = useState(false);

  const getTotalSteps = () => {
    return mode === "postTraining" ? 3 : 1;
  };

  const handleClose = () => {
    if (onClose) onClose();
  };

  const handleComplete = () => {
    if (onComplete) onComplete(dataValue);
    if (onClose) onClose();
  };

  const handleSkip = () => {
    setShowSkipConfirm(true);
  };

  const confirmSkip = () => {
    if (onSkip) onSkip();
    setShowSkipConfirm(false);
    if (onClose) onClose();
  };

  const cancelSkip = () => {
    setShowSkipConfirm(false);
  };

  const handleValueChange = (newValue) => {
    setDataValue(newValue);
  };

  const renderCurrentPopup = () => {
    if (mode === "settings") {
      return (
        <DataInputPopup
          value={dataValue}
          onValueChange={handleValueChange}
          onClose={handleClose}
          onBack={handleClose}
          onNext={handleComplete}
        />
      );
    }

    switch (currentStep) {
      case 1:
        return (
          <DataIntroPopup
            onLater={handleSkip}
            onFill={() => setCurrentStep(2)}
          />
        );
      case 2:
        return (
          <DataInputPopup
            value={dataValue}
            onValueChange={handleValueChange}
            onClose={handleSkip}
            onBack={() => setCurrentStep(1)}
            onNext={() => setCurrentStep(3)}
          />
        );
      case 3:
        return (
          <DataCompletePopup
            onStart={handleComplete}
            onBack={() => setCurrentStep(2)}
          />
        );
      default:
        return null;
    }
  };

  if (currentStep > getTotalSteps() && mode === "postTraining") {
    return null;
  }

  return (
    <>
      <div
        className="overlay"
        onClick={mode === "settings" ? handleClose : cancelSkip}
      />
      <div className="data-flow">{renderCurrentPopup()}</div>

      <ConfirmationModal
        isOpen={showSkipConfirm}
        message="Вы уверены, что хотите пропустить заполнение данных?"
        confirmText="Да, пропустить"
        cancelText="Нет, вернуться назад"
        onConfirm={confirmSkip}
        onCancel={cancelSkip}
      />
    </>
  );
};

export default DataFlow;
