import type { Meta, StoryObj } from "@storybook/react";
import { Multiselect } from "./Multiselect";

const meta: Meta<typeof Multiselect> = {
  title: "Basic/Multiselect",
  component: Multiselect
};

export default meta;

type Story = StoryObj<typeof Multiselect>;

export const Basic: Story = {
  args: {
    options: ["餐饮", "交通", "购物", "房租", "医疗", "娱乐"]
  }
};
