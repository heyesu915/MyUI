import "../../styles/ui.css";
import React, { useState } from "react";

type TabItem = {
  label: string;
  content: string;
};

type TabsProps = {
  tabs: TabItem[];
};

export function Tabs({ tabs }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = tabs[activeIndex] as TabItem;

  return (
    <div className="ui-box ui-tabs">
      <div className="ui-tab-list">
        {tabs.map((tab, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={tab.label + index}
              className={`ui-tab-button ${isActive ? "active" : ""}`}
              onClick={() => setActiveIndex(index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="ui-tab-panel">{active.content}</div>
    </div>
  );
}


