import "../../styles/ui.css";
import React, { useState } from "react";

type InputProps = {
  label: string;
  placeholder: string;
};

export function Input({ label, placeholder }: InputProps) {
  const [value, setValue] = useState("");

  return (
    <div className="ui-box ui-input-box">
      <div className="ui-title">{label}</div>
      <input
        className="ui-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}


