import type { Meta, StoryObj } from "@storybook/angular-vite";
import { moduleMetadata } from "@storybook/angular-vite";
import { Icon } from "bazik/icons";

import { Button } from "./button";

const meta: Meta<Button> = {
  component: Button,
  title: "Atoms/Button",
  decorators: [moduleMetadata({ imports: [Button] })],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["primary", "secondary"],
    },
    size: {
      control: "inline-radio",
      options: ["md", "lg"],
    },
  },
  args: { variant: "primary", size: "md" },
  render: (args) => ({
    props: args,
    template: `<button bzk-button type="button" [variant]="variant" [size]="size">Button</button>`,
  }),
};
export default meta;

type Story = StoryObj<Button>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Disabled: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; gap: 8px;">
        <button bzk-button type="button" disabled>Primary</button>
        <button bzk-button type="button" variant="secondary" disabled>Secondary</button>
      </div>
    `,
  }),
};

export const WithIcon: Story = {
  decorators: [moduleMetadata({ imports: [Icon] })],
  render: (args) => ({
    props: args,
    template: `
      <button bzk-button type="button" [variant]="variant" [size]="size">
        <bzk-icon name="add" />
        <span>Create</span>
      </button>
    `,
  }),
};
