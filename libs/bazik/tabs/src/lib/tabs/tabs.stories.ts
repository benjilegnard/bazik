import {
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";
import { expect } from "storybook/test";
import { TabPanel } from "../tab-panel/tab-panel";
import { Tabs } from "./tabs";

const meta: Meta<Tabs> = {
  component: Tabs,
  title: "Tabs/Tabs",
  decorators: [
    moduleMetadata({
      imports: [TabPanel],
    }),
  ],
};
export default meta;

type Story = StoryObj<Tabs>;

export const Basic: Story = {
  render: () => ({
    template: `
      <bzk-tabs>
        <bzk-tab-panel label="Overview">
          <p>Overview of the asset.</p>
        </bzk-tab-panel>
        <bzk-tab-panel label="Locations">
          <p>List of locations served by the asset.</p>
        </bzk-tab-panel>
        <bzk-tab-panel label="Stations">
          <p>Stations attached to this asset.</p>
        </bzk-tab-panel>
      </bzk-tabs>
    `,
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("tablist")).toBeTruthy();
    await expect(canvas.getAllByRole("tab").length).toBe(3);
  },
};

export const LongLabels: Story = {
  render: () => ({
    template: `
      <bzk-tabs>
        <bzk-tab-panel label="Recent activity and audit log">
          <p>Recent activity content.</p>
        </bzk-tab-panel>
        <bzk-tab-panel label="Operational metrics">
          <p>Metrics content.</p>
        </bzk-tab-panel>
        <bzk-tab-panel label="Maintenance schedule">
          <p>Maintenance content.</p>
        </bzk-tab-panel>
      </bzk-tabs>
    `,
  }),
};
