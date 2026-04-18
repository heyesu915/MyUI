import React from "react";
import "../../styles/ui.css";

type ButtonProps = {
  text: string;
  onClick: () => void;
};

export function Button({ text, onClick }: ButtonProps) {
  return (
    <button className="ui-button" onClick={onClick}>
      {text}
    </button>
  );
}


