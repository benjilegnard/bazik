import { provideTransloco } from "@jsverse/transloco";
import {
  applicationConfig,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";

import { LANGS } from "bazik/core";
import { expect } from "storybook/test";
import { Menu } from "./menu";

const meta: Meta<Menu> = {
  component: Menu,
  title: "Menu/Menu",
  decorators: [
    applicationConfig({
      providers: [
        // The `bzkMenu` scope (and its loader) is provided by the Menu
        // component itself; here we only wire the root Transloco engine.
        provideTransloco({
          config: {
            availableLangs: [...LANGS],
            defaultLang: "en-GB",
            reRenderOnLangChange: true,
          },
        }),
      ],
    }),
  ],
};
export default meta;

type Story = StoryObj<Menu>;

/**
 * The menu starts collapsed, showing only the entry icons. Use the handle on
 * the trailing edge to expand it and reveal the labels.
 */
export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("navigation")).toBeTruthy();
    await expect(canvas.getAllByTitle("Dashboard").length).toBe(1);
  },
};
