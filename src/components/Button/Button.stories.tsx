import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Basic/Button",
  component: Button
};
export default meta;

type Story = StoryObj<typeof Button>;
export const Basic: Story = {
  args: {
    text: "点我",
    onClick: () => {
      console.log("clicked");
    }
  }
};
