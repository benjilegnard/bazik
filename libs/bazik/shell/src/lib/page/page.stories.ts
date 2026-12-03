import { provideRouter, RouterLink } from "@angular/router";
import { Button } from "bazik/atoms";
import {
  applicationConfig,
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";

import { Breadcrumbs } from "../breadcrumbs/breadcrumbs";
import { Page } from "./page";

const meta: Meta<Page> = {
  decorators: [
    applicationConfig({
      providers: [provideRouter([{ path: "**", redirectTo: "" }])],
    }),
    moduleMetadata({
      imports: [Button, Breadcrumbs, RouterLink],
    }),
  ],
  component: Page,
  title: "Shell/Page",
  argTypes: {
    backArrow: { control: "boolean" },
    title: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<Page>;

export const Default: Story = {
  args: {
    title: "Page title",
  },
  render: (args) => ({
    props: args,
    template: `
      <bzk-page [backArrow]="backArrow" [title]="title">
        <p>This is the page content area, projected after the header.</p>
      </bzk-page>
    `,
  }),
};

export const WithBackArrow: Story = {
  args: {
    backArrow: true,
    title: "Detail page",
  },
  render: (args) => ({
    props: args,
    template: `
      <bzk-page [backArrow]="backArrow" [title]="title">
        <p>Use the back arrow to navigate to the parent route.</p>
      </bzk-page>
    `,
  }),
};

export const WithBreadcrumbs: Story = {
  args: {
    backArrow: false,
    title: "Detail page",
  },
  render: (args) => ({
    props: { ...args, ROUTE: "." },
    template: `
      <bzk-page [backArrow]="backArrow" [title]="title">
        <bzk-breadcrumbs bzk-page-breadcrumbs>
          <a bzk-breadcrumb-entry [routerLink]="ROUTE">Home</a>
          <a bzk-breadcrumb-entry [routerLink]="ROUTE">Customers</a>
          <span bzk-breadcrumb-entry>Detail</span>
        </bzk-breadcrumbs>
        <p>
          Mark the projected breadcrumbs with the
          <code>bzk-page-breadcrumbs</code> attribute so they land in the
          header's secondary row.
        </p>
      </bzk-page>
    `,
  }),
};

export const WithActions: Story = {
  args: {
    backArrow: false,
    title: "CPO list",
  },
  render: (args) => ({
    props: args,
    template: `
      <bzk-page [backArrow]="backArrow" [title]="title">
        <ng-container bzk-page-actions>
          <button bzk-button type="button">Create New</button>
          <button bzk-button variant="secondary" type="button">Export</button>
        </ng-container>
        <p>
          Project elements with the <code>bzk-page-actions</code> attribute to
          render them on the right side of the page header.
        </p>
      </bzk-page>
    `,
  }),
};

export const WithBreadcrumbsAndActions: Story = {
  args: {
    backArrow: true,
    title: "CPO detail",
  },
  render: (args) => ({
    props: { ...args, ROUTE: "." },
    template: `
      <bzk-page [backArrow]="backArrow" [title]="title">
        <bzk-breadcrumbs bzk-page-breadcrumbs>
          <a bzk-breadcrumb-entry [routerLink]="ROUTE">Home</a>
          <a bzk-breadcrumb-entry [routerLink]="ROUTE">CPOs</a>
          <span bzk-breadcrumb-entry>Acme Charging</span>
        </bzk-breadcrumbs>
        <ng-container bzk-page-actions>
          <button bzk-button type="button">Save</button>
          <button bzk-button variant="secondary" type="button">Cancel</button>
        </ng-container>
        <p>
          Combine <code>bzk-page-breadcrumbs</code> and
          <code>bzk-page-actions</code> to fill both slots of the header at
          once.
        </p>
      </bzk-page>
    `,
  }),
};
