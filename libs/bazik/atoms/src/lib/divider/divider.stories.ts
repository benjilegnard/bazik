import type { Meta, StoryObj } from "@storybook/angular-vite";
import { Divider } from "./divider";

const meta: Meta<Divider> = {
  component: Divider,
  title: "Atoms/Divider",
  argTypes: {
    direction: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
  },
};
export default meta;

type Story = StoryObj<Divider>;

export const Horizontal: Story = {
  args: { direction: "horizontal" },
};

export const Vertical: Story = {
  args: { direction: "vertical" },
  render: (args) => ({
    props: args,
    template: `<div style="height: 80px; display: flex;"><bzk-divider [direction]="direction" /></div>`,
  }),
};
