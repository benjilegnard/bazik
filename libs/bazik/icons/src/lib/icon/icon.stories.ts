import type { Meta, StoryObj } from "@storybook/angular-vite";
import { Icon } from "./icon";

const meta: Meta<Icon> = {
  component: Icon,
  title: "Icons/Icon",
  argTypes: {
    size: {
      control: "inline-radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    filled: { control: "boolean" },
  },
  args: { name: "home", size: "md", filled: false },
};
export default meta;

type Story = StoryObj<Icon>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; gap: 16px; align-items: center;">
        <bzk-icon [name]="name" size="xs" />
        <bzk-icon [name]="name" size="sm" />
        <bzk-icon [name]="name" size="md" />
        <bzk-icon [name]="name" size="lg" />
        <bzk-icon [name]="name" size="xl" />
      </div>
    `,
  }),
};

export const Filled: Story = {
  args: { name: "favorite", filled: true },
};
