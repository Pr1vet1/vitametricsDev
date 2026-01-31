import React from "react";
import TrainingCard from "./TrainingCard";

const StepsTrainingCard = ({ stepNumber = 2, onButtonClick, onSkip }) => {
  const stepsConfig = {
    2: {
      title: "Внесение данных",
      image: "decor-2",
      contentTitle: "Сфокусируйтесь на главном",
      contentText:
        "Выберите до 4 характеристик, которые хотите отслеживать в этом блоке. Также вы можете добавить свои разделы и характеристики",
    },
    3: {
      title: "Анализ графиков",
      image: "decor-3",
      contentTitle: "Ваша личная аналитика",
      contentText:
        "Ваши ощущения обретают форму. Большая диаграмма показывает общий индекс, маленькие — детали по каждому параметру",
    },
    4: {
      title: "Заметки",
      image: "decor-4",
      contentTitle: "Цифры — не всё",
      contentText:
        "В заметках можно записать, что повлияло на ваши показатели: стресс на работе, новая тренировка или просто хороший день",
    },
    5: {
      title: "Общая картина",
      image: "decor-5",
      contentTitle: "Обзор всех сфер жизни",
      contentText:
        'На странице "Все разделы" вы увидите сводку всех показателей. Быстро оцените, где прогресс, а где нужно уделить внимание',
    },
    6: {
      title: "Профиль и настройки",
      image: "decor-6",
      contentTitle: "Настройте платформу под себя",
      contentText:
        "Смените тему, обновите личные данные. Также здесь можно включить ежедневные напоминания для формирования привычки",
    },
  };

  const step = stepsConfig[stepNumber] || stepsConfig[2];

  return (
    <TrainingCard
      type="step"
      title={step.title}
      image={step.image}
      contentTitle={step.contentTitle}
      contentText={step.contentText}
      buttons={[
        { text: "Назад", variant: "border-white", action: "prev" },
        { text: "Далее", variant: "default", action: "next" },
      ]}
      showCloseButton={true}
      showDots={true}
      currentDot={stepNumber - 1}
      totalDots={5}
      onButtonClick={onButtonClick}
      onSkip={onSkip}
    />
  );
};

export default StepsTrainingCard;
