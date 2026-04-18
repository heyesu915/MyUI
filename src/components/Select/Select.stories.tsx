import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select";

const meta: Meta<typeof Select> = {
  title: "Basic/Select",
  component: Select
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Basic: Story = {
  args: {
    label: "分类",
    options: [
      { label: "餐饮", disabled: false },
      { label: "交通", disabled: true },
      { label: "购物", disabled: false },
      { label: "娱乐", disabled: false }
    ]
  }
};
