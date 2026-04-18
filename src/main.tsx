import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/ui.css";
import {
  Alert,
  Button,
  Menu,
  Multiselect,
  Tabs,
  Icon,
  Input,
  Select,
  Upload,
  Form
} from "./index";

function App() {
  return (
    <div
      style={{
        padding: 20,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16
      }}
    >
      <Alert title="提示" text="这是一个浅蓝+奶黄色调的提示框" />
      <Button text="点我" onClick={() => console.log("clicked")} />
      <Menu items={["首页", "产品", "关于", "联系"]} />
      <Multiselect options={["餐饮", "交通", "购物", "房租", "医疗", "娱乐"]} />
      <Tabs
        tabs={[
          { label: "介绍", content: "这里是介绍内容" },
          { label: "参数", content: "这里是参数内容" },
          { label: "示例", content: "这里是示例内容" }
        ]}
      />
      <div className="ui-box" style={{ padding: 10, display: "flex", gap: 10 }}>
        <Icon name="check" size={20} />
        <Icon name="menu" size={20} />
        <Icon name="star" size={20} />
      </div>
      <Input label="昵称" placeholder="请输入昵称" />
      <Select
        label="分类"
        options={[
          { label: "餐饮", disabled: false },
          { label: "交通", disabled: true },
          { label: "购物", disabled: false },
          { label: "娱乐", disabled: false }
        ]}
      />
      <Upload label="上传文件" multiple={true} />
      <Form title="记一笔" />
    </div>
  );
}

const root = document.getElementById("root") as HTMLElement;

ReactDOM.createRoot(root).render(<App />);
