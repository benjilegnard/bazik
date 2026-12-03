import { provideRouter } from "@angular/router";
import { Button } from "bazik/atoms";
import {
  applicationConfig,
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";

import { PageHeader } from "./page-header";

const meta: Meta<PageHeader> = {
  decorators: [
    applicationConfig({
      providers: [provideRouter([{ path: "**", redirectTo: "" }])],
    }),
    moduleMetadata({
      imports: [Button],
    }),
  ],
  component: PageHeader,
  title: "Shell/PageHeader",
  argTypes: {
    withBackArrow: {
      control: "boolean",
    },
    parentPath: {
      control: "text",
    },
  },
};
export default meta;

type Story = StoryObj<PageHeader>;

export const Default: Story = {
  args: {},
  render: (args) => ({
    props: args,
    template: `
      <bzk-page-header>
        <h1>Page Header</h1>
      </bzk-page-header>
    `,
  }),
};

export const WithBackArrow: Story = {
  args: {
    withBackArrow: true,
    parentPath: ".",
  },
  render: (args) => ({
    props: args,
    template: `
      <bzk-page-header
        [withBackArrow]="withBackArrow"
        [parentPath]="parentPath"
      >
        <h1>Page Header</h1>
      </bzk-page-header>
    `,
  }),
};

export const WithActions: Story = {
  args: {},
  render: (args) => ({
    props: args,
    template: `
      <bzk-page-header>
        <h1>Page Header</h1>
        <ng-container bzk-header-actions>
          <button bzk-button type="button">Create New</button>
          <button bzk-button variant="secondary" type="button">Export</button>
        </ng-container>
      </bzk-page-header>
    `,
  }),
};
