import { RouterLink, RouterLinkActive, provideRouter } from "@angular/router";
import {
  applicationConfig,
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";
import { expect } from "storybook/test";
import { TabButton } from "./tab-button";

const meta: Meta<TabButton> = {
  component: TabButton,
  title: "Tabs/TabButton",
};
export default meta;

type Story = StoryObj<TabButton>;

export const AsButton: Story = {
  render: () => ({
    template: `<button bzk-tab-button>Tab</button>`,
    styles: [
      `
        :host{
          display: flex;
          flex-direction: row;
          align-items: start
        }
      `,
    ],
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button")).toBeTruthy();
  },
};

export const AsButtonActive: Story = {
  render: () => ({
    template: `<button bzk-tab-button class="active">Tab</button>`,
  }),
};

export const AsButtonDisabled: Story = {
  render: () => ({
    template: `<button bzk-tab-button disabled>Tab</button>`,
  }),
};

export const AsLink: Story = {
  render: () => ({
    template: `<a bzk-tab-button href="#overview">Overview</a>`,
    styles: [
      `
        :host{
          display: flex;
          flex-direction: row;
          align-items: start
        }
      `,
    ],
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link")).toBeTruthy();
  },
};

export const AsLinkActive: Story = {
  render: () => ({
    template: `<a bzk-tab-button class="active" href="#overview">Overview</a>`,
    styles: [
      `
        :host{
          display: flex;
          flex-direction: row;
          align-items: start
        }
      `,
    ],
  }),
};

export const AsLinkDisabled: Story = {
  render: () => ({
    template: `<a bzk-tab-button class="disabled" href="#overview">Overview</a>`,
    styles: [
      `
        :host{
          display: flex;
          flex-direction: row;
          align-items: start
        }
      `,
    ],
  }),
};

export const AsRouterLink: Story = {
  decorators: [
    moduleMetadata({
      imports: [RouterLink, RouterLinkActive],
    }),
    applicationConfig({
      providers: [provideRouter([{ path: "**", children: [] }])],
    }),
  ],
  render: () => ({
    template: `
      <nav>
        <a bzk-tab-button routerLink="/overview" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
          Overview
        </a>
        <a bzk-tab-button routerLink="/locations" routerLinkActive="active">Locations</a>
        <a bzk-tab-button routerLink="/stations" routerLinkActive="active">Stations</a>
      </nav>
    `,
    styles: [
      `
        nav {
          display: flex;
          flex-direction: row;
          align-items: start
        }
      `,
    ],
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("link").length).toBe(3);
  },
};
