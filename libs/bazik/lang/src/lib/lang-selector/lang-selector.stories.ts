import { provideTransloco } from "@jsverse/transloco";
import {
  applicationConfig,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";

import { LANGS } from "bazik/core";
import { LangSelector } from "./lang-selector";

const meta: Meta<LangSelector> = {
  component: LangSelector,
  title: "Lang/LangSelector",
  decorators: [
    applicationConfig({
      providers: [
        // The `bzkLang` scope (and its loader) is provided by the LangSelector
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
  argTypes: {
    reversed: { control: "boolean" },
    hideLabel: { control: "boolean" },
    storageKey: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<LangSelector>;

export const Default: Story = {
  args: {
    reversed: false,
    hideLabel: false,
  },
};

export const Reversed: Story = {
  args: {
    reversed: true,
    hideLabel: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 1.5rem;">
        <bzk-lang-selector [reversed]="reversed" [hideLabel]="hideLabel" />
      </div>
    `,
  }),
};

export const HiddenLabel: Story = {
  args: {
    reversed: false,
    hideLabel: true,
  },
};

/**
 * Restrict the dropdown to a subset of languages by passing a `languages`
 * array. Here only English (GB) and Français are offered.
 */
export const RestrictedLanguages: Story = {
  args: {
    reversed: false,
    hideLabel: false,
    languages: [
      { code: "en-GB", label: "English" },
      { code: "fr-FR", label: "Français" },
    ],
  },
};
