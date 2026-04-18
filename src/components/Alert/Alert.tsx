import React from "react";
import "../../styles/ui.css";

type AlertProps = {
  title: string;
  text: string;
};
export function Alert({ title, text }: AlertProps) {
  return (
    <div className="ui-box ui-alert">
      <div className="ui-title">{title}</div>
      <p className="ui-alert-text">{text}</p>
    </div>
  );
}


