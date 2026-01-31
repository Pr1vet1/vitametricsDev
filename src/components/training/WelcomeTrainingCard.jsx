import React from "react";
import TrainingCard from "./TrainingCard";

const WelcomeTrainingCard = ({ stepNumber = 1, onButtonClick, onSkip }) => {
  const steps = {
    1: {
      title: "Добро пожаловать в",
      titleHighlight: "VitaMetrics",
      image: "decor-1",
      contentTitle: "Готовы превратить свои ощущения в наглядные данные?",
      contentText:
        "За 5 минут я покажу вам всю мощь платформы. Вы научитесь отслеживать самочувствие, анализировать прогресс и получать советы для улучшения качества жизни",
      buttons: [
        { text: "Пропустить", variant: "border-white", action: "skip" },
        { text: "Начать обучение", variant: "with-arrow", action: "next" },
      ],
    },
    7: {
      title: "Самое важное —",
      titleHighlight: "регулярность",
      image: "decor-7",
      contentTitle: "Главный секрет успеха — регулярность!",
      contentText:
        "Вносите данные каждый день, и уже в скором времени вы увидете свои результаты. Давайте начнём прямо сейчас?",
      buttons: [
        { text: "Назад", variant: "border-white", action: "prev" },
        {
          text: "Начать прямо сейчас",
          variant: "with-arrow",
          action: "finish",
        },
      ],
    },
  };

  const step = steps[stepNumber] || steps[1];

  return (
    <TrainingCard
      type="welcome"
      title={step.title}
      titleHighlight={step.titleHighlight}
      image={step.image}
      contentTitle={step.contentTitle}
      contentText={step.contentText}
      buttons={step.buttons}
      showCloseButton={false}
      onButtonClick={onButtonClick}
      onSkip={onSkip}
    />
  );
};

export default WelcomeTrainingCard;
