import React from "react";
import ThemeImage from "../ThemeImage";

const TrainingCard = ({
  type = "welcome",
  title,
  titleHighlight,
  image,
  contentTitle,
  contentText,
  showCloseButton = false,
  showDots = false,
  currentDot = 1,
  totalDots = 5,
  buttons = [],
  onSkip,
  onButtonClick,
}) => {
  const handleButtonClick = (action) => {
    if (onButtonClick) {
      onButtonClick(action);
    }
  };

  const renderNavigation = () => {
    if (!showDots) {
      return (
        <>
          {buttons.map((button, index) => (
            <button
              key={index}
              className={`button ${
                button.variant === "border-white" ? "button--border-white" : ""
              } ${button.variant === "with-arrow" ? "button--with-arrow" : ""}`}
              onClick={() => handleButtonClick(button.action)}
            >
              {button.text}
              {button.variant === "with-arrow" && (
                <img src="/assets/images/icons/arrow-next.svg" alt="" />
              )}
            </button>
          ))}
        </>
      );
    }

    return (
      <>
        {buttons[0] && (
          <button
            className={`button ${
              buttons[0].variant === "border-white"
                ? "button--border-white"
                : ""
            }`}
            onClick={() => handleButtonClick(buttons[0].action)}
          >
            {buttons[0].text}
          </button>
        )}
        <div className="training__bottom-dots">
          {Array.from({ length: totalDots }).map((_, index) => (
            <span
              key={index}
              className={`training__bottom-dot ${
                index + 1 === currentDot ? "active" : ""
              }`}
            />
          ))}
        </div>
        {buttons[1] && (
          <button
            className="button"
            onClick={() => handleButtonClick(buttons[1].action)}
          >
            {buttons[1].text}
          </button>
        )}
      </>
    );
  };

  return (
    <div className="training">
      <div className="training__top">
        {showCloseButton && (
          <button className="training__top-btn" onClick={onSkip}>
            <svg viewBox="0 0 22 22" fill="none" className="close-btn">
              <path
                d="M1 1L21 21M21 1L0.999999 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
        <h4 className="trainig__top-title fw-bold text-center mt-30 mb-30">
          {title}{" "}
          {titleHighlight && (
            <span className="training__top-title--green">{titleHighlight}</span>
          )}
        </h4>
        <ThemeImage name={image} alt="" folder="decor" />
      </div>
      <div className="training__bottom">
        <p className="training__bottom-title">{contentTitle}</p>
        <p className="training__bottom-text">{contentText}</p>
        <div className="training__bottom-nav">{renderNavigation()}</div>
      </div>
    </div>
  );
};

export default TrainingCard;
