import type { Meta, StoryObj } from "@storybook/angular-vite";
import { moduleMetadata } from "@storybook/angular-vite";

import { Tile } from "./tile";

const meta: Meta<Tile> = {
  component: Tile,
  title: "Atoms/Tile",
  decorators: [moduleMetadata({ imports: [Tile] })],
  render: () => ({
    template: `<div bzk-tile style="max-width: 320px;">Some content grouped in a tile.</div>`,
  }),
};
export default meta;

type Story = StoryObj<Tile>;

export const Default: Story = {};
