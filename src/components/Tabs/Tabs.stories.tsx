import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Basic/Tabs",
  component: Tabs
};
export default meta;

type Story = StoryObj<typeof Tabs>;
export const Basic: Story = {
  args: {
    tabs: [
      { label: "价格", content: "这里是价格内容" },
      { label: "品质", content: "这里是品质内容" },
      { label: "打分", content: "这里是打分内容" }
    ]
  }
};
