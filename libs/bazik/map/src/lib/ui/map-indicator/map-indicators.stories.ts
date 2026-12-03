import type { Meta, StoryObj } from "@storybook/angular-vite";
import { expect } from "storybook/test";
import { MapIndicator, type MapIndicatorColor } from "./map-indicator";

const COLORS: MapIndicatorColor[] = [
  "blue",
  "green",
  "grey",
  "orange",
  "pink",
  "purple",
  "red",
  "teal",
  "yellow",
];

const meta: Meta<MapIndicator> = {
  component: MapIndicator,
  title: "Map/Indicators",
  argTypes: {
    color: {
      control: "select",
      options: COLORS,
    },
    type: {
      control: "inline-radio",
      options: ["circle", "location"],
    },
  },
};
export default meta;

type Story = StoryObj<MapIndicator>;

export const Circle: Story = {
  args: {
    type: "circle",
    color: "green",
  },
  render: (args) => ({
    props: args,
    template: `<bzk-map-indicator [type]="type" [color]="color" />`,
  }),
  play: async ({ canvasElement }) => {
    const circle = canvasElement.querySelector<HTMLElement>(".circle");
    await expect(circle).toBeTruthy();
    await expect(circle?.style.backgroundColor).toBe(
      "var(--bzk-color-data-green-400-default)",
    );
  },
};

export const AllColors: Story = {
  render: () => ({
    props: { colors: COLORS },
    template: `
      <div style="display: flex; gap: 12px; align-items: center;">
        @for (color of colors; track color) {
          <bzk-map-indicator type="circle" [color]="color" />
        }
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const circles = canvasElement.querySelectorAll(".circle");
    await expect(circles.length).toBe(COLORS.length);
  },
};

export const Location: Story = {
  args: {
    type: "location",
  },
  render: (args) => ({
    props: args,
    template: `<bzk-map-indicator [type]="type" />`,
  }),
  play: async ({ canvasElement }) => {
    const pin = canvasElement.querySelector<SVGElement>("svg.location");
    await expect(pin).toBeTruthy();
  },
};
