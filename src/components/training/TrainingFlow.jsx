import React, { useState } from "react";
import WelcomeTrainingCard from "./WelcomeTrainingCard";
import StepsTrainingCard from "./StepsTrainingCard";
import ConfirmationModal from "../ConfirmationModal";

const TrainingFlow = ({ onComplete, onSkip }) => {
  const [showSkipConfirm, setShowSkipConfirm] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showTraining, setShowTraining] = useState(true);
  const totalSteps = 7;

  const handleButtonClick = (action) => {
    switch (action) {
      case "next":
        if (currentStep < totalSteps) {
          setCurrentStep(currentStep + 1);
        } else {
          completeTraining();
        }
        break;
      case "prev":
        if (currentStep > 1) {
          setCurrentStep(currentStep - 1);
        }
        break;
      case "skip":
        setShowSkipConfirm(true);
        break;
      case "finish":
        completeTraining();
        break;
    }
  };

  const completeTraining = () => {
    // localStorage.setItem("vitaMetrics_training_completed", "true");
    setShowTraining(false);
    onComplete?.();
  };

  const handleSkipClick = () => {
    setShowSkipConfirm(true);
  };

  const confirmSkip = () => {
    setShowSkipConfirm(false);
    completeTraining();
  };

  const cancelSkip = () => {
    setShowSkipConfirm(false);
  };

  const renderStep = () => {
    // if (!showTraining) return null;

    if (currentStep === 1 || currentStep === 7) {
      return (
        <WelcomeTrainingCard
          stepNumber={currentStep}
          onButtonClick={handleButtonClick}
          onSkip={handleSkipClick}
        />
      );
    } else {
      return (
        <StepsTrainingCard
          stepNumber={currentStep}
          onButtonClick={handleButtonClick}
          onSkip={handleSkipClick}
        />
      );
    }
  };

  return (
    <>
      {showTraining && (
        <>
          <div>{renderStep()}</div>
          <div className="overlay" />
        </>
      )}

      <ConfirmationModal
        isOpen={showSkipConfirm}
        message="Вы уверены, что хотите пропустить обучение?"
        confirmText="Да, пропустить"
        cancelText="Нет, вернуться назад"
        onConfirm={confirmSkip}
        onCancel={cancelSkip}
      />
    </>
  );
};

export default TrainingFlow;
