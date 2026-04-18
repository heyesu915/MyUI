import type { Meta, StoryObj } from "@storybook/react";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Basic/Alert",
  component: Alert
};
export default meta;

type Story = StoryObj<typeof Alert>;
export const Basic: Story = {
  args: {
    title: "提示",
    text: "这是荷叶酥的第一个Alert组件"
  }
};
