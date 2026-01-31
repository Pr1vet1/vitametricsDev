import React from "react";
import { useTheme } from "../contexts/ThemeContext";

const ThemeImage = ({
  name,
  alt = "",
  className = "",
  folder = "decor",
  extension = "svg",
}) => {
  const { theme } = useTheme();

  const imagePath = `/assets/images/${folder}/${theme}/${name}.${extension}`;

  return <img src={imagePath} alt={alt} className={className} loading="lazy" />;
};

export default ThemeImage;
