import "../../styles/ui.css";
import React, { useState } from "react";

type MenuProps = {
  items: string[];
};

export function Menu({ items }: MenuProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="ui-box ui-menu">
      {items.map((item, index) => {
        const isActive = index === activeIndex;

        return (
          <div
            key={item + index}
            className={`ui-menu-item ${isActive ? "active" : ""}`}
            onClick={() => setActiveIndex(index)}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
}


