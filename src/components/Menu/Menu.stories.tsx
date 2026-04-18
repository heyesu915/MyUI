import type { Meta, StoryObj } from "@storybook/react";
import { Menu } from "./Menu";

const meta: Meta<typeof Menu> = {
  title: "Basic/Menu",
  component: Menu
};
export default meta;

type Story = StoryObj<typeof Menu>;
export const Basic: Story = {
  args: {
    items: ["购物", "饮食", "交通", "娱乐"]
  }
};
