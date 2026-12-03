import type { Meta, StoryObj } from "@storybook/angular-vite";
import { Loader } from "./loader";

const meta: Meta<Loader> = {
  component: Loader,
  title: "Atoms/Loader",
  argTypes: {
    label: {
      control: "text",
    },
    size: {
      control: "inline-radio",
      options: ["sm", "lg"],
    },
  },
};
export default meta;

type Story = StoryObj<Loader>;

export const Default: Story = {
  args: { size: "sm" },
};

export const WithLabel: Story = {
  args: { label: "Loading...", size: "sm" },
};

export const Large: Story = {
  args: { label: "Loading...", size: "lg" },
};
