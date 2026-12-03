import { provideRouter, RouterLink } from "@angular/router";
import {
  applicationConfig,
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";

import { Breadcrumbs } from "./breadcrumbs";

const meta: Meta<Breadcrumbs> = {
  decorators: [
    applicationConfig({
      providers: [provideRouter([{ path: "**", redirectTo: "" }])],
    }),
    moduleMetadata({
      imports: [RouterLink],
    }),
  ],
  component: Breadcrumbs,
  title: "Shell/Breadcrumbs",
};

export default meta;

type Story = StoryObj<Breadcrumbs>;

export const Default: Story = {
  render: () => ({
    props: {
      HOME_ROUTE: ".",
      PRICING_ROUTE: ".",
    },
    template: `
			<bzk-breadcrumbs>
				<a bzk-breadcrumb-entry [routerLink]="HOME_ROUTE">Home</a>
				<a bzk-breadcrumb-entry [routerLink]="PRICING_ROUTE">Pricing</a>
				<span bzk-breadcrumb-entry>Detail</span>
			</bzk-breadcrumbs>
		`,
  }),
};

export const LongLabels: Story = {
  render: () => ({
    props: {
      CUSTOMER_PORTAL_ROUTE: ".",
      SUBSCRIPTION_ROUTE: ".",
    },
    template: `
			<bzk-breadcrumbs>
				<a bzk-breadcrumb-entry [routerLink]="CUSTOMER_PORTAL_ROUTE">Customer Portal</a>
				<a bzk-breadcrumb-entry [routerLink]="SUBSCRIPTION_ROUTE">Subscriptions and Billing</a>
				<span bzk-breadcrumb-entry>Contract Details</span>
			</bzk-breadcrumbs>
		`,
  }),
};

export const Minimal: Story = {
  render: () => ({
    template: `
			<bzk-breadcrumbs>
				<span bzk-breadcrumb-entry>Dashboard</span>
			</bzk-breadcrumbs>
		`,
  }),
};

export const Wrapping: Story = {
  render: () => ({
    props: {
      ROUTE: ".",
    },
    template: `
			<bzk-breadcrumbs style="max-width: 480px;">
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Home</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Customers</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Northern Region</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Accounts</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Corporate</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Subscriptions</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Active</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Billing</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Invoices</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">2026</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Q1</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">March</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Week 12</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Invoice #INV-00427</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Line Items</a>
				<a bzk-breadcrumb-entry [routerLink]="ROUTE">Adjustments</a>
				<span bzk-breadcrumb-entry>Detail</span>
			</bzk-breadcrumbs>
		`,
  }),
};
