import "../../styles/ui.css";
import React, { useState } from "react";

type MultiselectProps = {
  options: string[];
};

export function Multiselect({ options }: MultiselectProps) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggleOption(option: string) {
    const hasOption = selected.includes(option);

    if (hasOption) {
      setSelected(selected.filter((item) => item !== option));
    } else {
      setSelected([...selected, option]);
    }
  }

  return (
    <div className="ui-box ui-multi">
      {options.map((option) => {
        const checked = selected.includes(option);

        return (
          <label key={option} className="ui-multi-item">
            <input
              type="checkbox"
              checked={checked}
              onChange={() => toggleOption(option)}
            />
            {option}
          </label>
        );
      })}
    </div>
  );
}


