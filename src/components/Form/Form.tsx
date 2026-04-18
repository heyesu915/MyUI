import "../../styles/ui.css";
import React, { useState } from "react";

type FormProps = {
  title: string;
};

export function Form({ title }: FormProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("提交: " + name + " / " + amount + " / " + note);
  }

  return (
    <form className="ui-box ui-form" onSubmit={onSubmit}>
      <div className="ui-title">{title}</div>
      <div className="ui-form-row">
        <div className="ui-form-label">名称</div>
        <input
          className="ui-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="比如: 午饭"
        />
      </div>
      <div className="ui-form-row">
        <div className="ui-form-label">金额</div>
        <input
          className="ui-input"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="比如: 25"
        />
      </div>
      <div className="ui-form-row">
        <div className="ui-form-label">备注</div>
        <input
          className="ui-input"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="可不填"
        />
      </div>
      <div className="ui-form-actions">
        <button className="ui-button" type="submit">
          提交
        </button>
      </div>
    </form>
  );
}


