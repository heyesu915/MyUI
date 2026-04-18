import React from "react";
import "../../styles/ui.css";

type IconProps = {
  name: "check" | "menu" | "star";
  size: number;
};

const icons = {
  check: "✓",
  menu: "≡",
  star: "★"
};

export function Icon({ name, size }: IconProps) {
  const text = icons[name];

  return (
    <span className="ui-icon" style={{ fontSize: size }}>
      {text}
    </span>
  );
}


