import type { Meta, StoryObj } from "@storybook/react";
import { Upload } from "./Upload";

const meta: Meta<typeof Upload> = {
  title: "Basic/Upload",
  component: Upload
};

export default meta;

type Story = StoryObj<typeof Upload>;

export const Basic: Story = {
  args: {
    label: "上传文件",
    multiple: true
  }
};
