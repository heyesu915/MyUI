import "../../styles/ui.css";
import React, { useState } from "react";

type SelectOption = {
  label: string;
  disabled: boolean;
};

type SelectProps = {
  label: string;
  options: SelectOption[];
};

export function Select({ label, options }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  function toggleOpen() {
    setOpen(!open);
  }

  function toggleOption(option: SelectOption) {
    if (option.disabled) {
      return;
    }

    if (selected.includes(option.label)) {
      setSelected(selected.filter((item) => item !== option.label));
    } else {
      setSelected([...selected, option.label]);
    }
  }

  return (
    <div className="ui-box ui-select">
      <div className="ui-title">{label}</div>
      <div className="ui-select-head" onClick={toggleOpen}>
        <div className="ui-select-value">
          {selected.length > 0 ? selected.join(", ") : "请选择"}
        </div>
        <div className="ui-select-arrow">{open ? "▲" : "▼"}</div>
      </div>
      {open && (
        <div className="ui-select-list">
          {options.map((option) => {
            const checked = selected.includes(option.label);
            const disabled = option.disabled;

            return (
              <label
                key={option.label}
                className={`ui-select-option ${disabled ? "disabled" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleOption(option)}
                  disabled={disabled}
                />
                {option.label}
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}


