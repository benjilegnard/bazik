import type { Meta, StoryObj } from "@storybook/angular-vite";
import { moduleMetadata } from "@storybook/angular-vite";
import { expect, userEvent, waitFor } from "storybook/test";
import { MapButtons } from "./map-buttons";
import { MapIconButton } from "../map-icon-button/map-icon-button";

const meta: Meta<MapButtons> = {
  component: MapButtons,
  title: "Map/Buttons",
  decorators: [moduleMetadata({ imports: [MapIconButton] })],
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
    expandable: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<MapButtons>;

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    expandable: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <bzk-map-buttons [orientation]="orientation" [expandable]="expandable">
        <button bzk-map-icon-button icon="add"></button>
        <button bzk-map-icon-button icon="remove"></button>
      </bzk-map-buttons>
    `,
  }),
};

export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
    expandable: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <bzk-map-buttons [orientation]="orientation" [expandable]="expandable">
        <button bzk-map-icon-button icon="circles_ext"></button>
        <button bzk-map-icon-button icon="warning_off"></button>
      </bzk-map-buttons>
    `,
  }),
};

export const Expandable: Story = {
  args: {
    orientation: "horizontal",
    expandable: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <bzk-map-buttons [orientation]="orientation" [expandable]="expandable">
        <button bzk-map-icon-button icon="circles_ext"></button>
        <button bzk-map-icon-button icon="warning_off"></button>
      </bzk-map-buttons>
    `,
    styles: [
      `
        :host{
          display: flex;
          flex-direction: row;
          justify-content: flex-end;
        }
    `,
    ],
  }),
  play: async ({ canvasElement }) => {
    // Collapsed: projected buttons are hidden, only the toggle is shown.
    const projected = canvasElement.querySelector<HTMLElement>(".projected");
    await expect(projected).toBeTruthy();
    await expect(projected?.classList.contains("hidden")).toBe(true);

    // The toggle is the icon button rendered as a direct child of the host
    // (projected buttons live inside `.projected`).
    const toggle = canvasElement.querySelector<HTMLButtonElement>(
      "bzk-map-buttons > button[bzk-map-icon-button]",
    );
    await expect(toggle).toBeTruthy();

    // Expanding reveals the projected buttons.
    await userEvent.click(toggle!);
    await waitFor(() =>
      expect(projected?.classList.contains("hidden")).toBe(false),
    );
    await waitFor(() =>
      expect(canvasElement.querySelector(".divider")).toBeInTheDocument(),
    );
  },
};
