import type { Meta, StoryObj } from "@storybook/angular-vite";
import { expect } from "storybook/test";
import { MapIconButton, type MapButtonIcon } from "./map-icon-button";

const ICONS: MapButtonIcon[] = [
  "more_horiz",
  "add",
  "remove",
  "circles_ext",
  "warning_off",
];

const meta: Meta<MapIconButton> = {
  component: MapIconButton,
  title: "Map/Icon Button",
  argTypes: {
    icon: {
      control: "select",
      options: ICONS,
    },
    active: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<MapIconButton>;

export const Default: Story = {
  args: {
    icon: "add",
    active: false,
    disabled: false,
  },
  render: (args) => ({
    props: args,
    template: `<button bzk-map-icon-button [icon]="icon" [active]="active" [disabled]="disabled"></button>`,
  }),
  play: async ({ canvas }) => {
    const button = await canvas.findByRole("button");
    await expect(button).toBeTruthy();
    await expect(button).not.toBeDisabled();
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const Active: Story = {
  args: {
    icon: "more_horiz",
    active: true,
  },
  render: (args) => ({
    props: args,
    template: `<button bzk-map-icon-button [icon]="icon" [active]="active"></button>`,
  }),
  play: async ({ canvas }) => {
    const button = await canvas.findByRole("button");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const Disabled: Story = {
  args: {
    icon: "add",
    disabled: true,
  },
  render: (args) => ({
    props: args,
    template: `<button bzk-map-icon-button [icon]="icon" [disabled]="disabled"></button>`,
  }),
  play: async ({ canvas }) => {
    const button = await canvas.findByRole("button");
    await expect(button).toBeDisabled();
  },
};

export const AllIcons: Story = {
  render: () => ({
    props: { icons: ICONS },
    template: `
      <div style="display: flex; gap: 8px; align-items: center;">
        @for (icon of icons; track icon) {
          <button bzk-map-icon-button [icon]="icon"></button>
        }
      </div>
    `,
  }),
  play: async ({ canvas }) => {
    const buttons = await canvas.findAllByRole("button");
    await expect(buttons.length).toBe(ICONS.length);
  },
};
