import type { Meta, StoryObj } from "@storybook/angular-vite";

import { PageContent } from "./page-content";

const meta: Meta<PageContent> = {
  component: PageContent,
  title: "Shell/PageContent",
};
export default meta;

type Story = StoryObj<PageContent>;

export const Default: Story = {
  render: () => ({
    template: `
      <bzk-page-content>
        <h2>Section title</h2>
        <p>
          The page content wrapper applies consistent padding and a vertical
          gap between projected children.
        </p>
        <p>Another block of content to illustrate the spacing.</p>
      </bzk-page-content>
    `,
  }),
};
