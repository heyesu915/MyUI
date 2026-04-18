import type { Meta, StoryObj } from "@storybook/react";
import { Icon } from "./Icon";

const meta: Meta<typeof Icon> = {
  title: "Basic/Icon",
  component: Icon
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const Basic: Story = {
  args: {
    name: "star",
    size: 24
  }
};
