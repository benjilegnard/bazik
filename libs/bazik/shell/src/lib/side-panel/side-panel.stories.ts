import { Button } from "bazik/atoms";
import {
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";

import { SidePanel } from "./side-panel";

const meta: Meta<SidePanel> = {
  decorators: [
    moduleMetadata({
      imports: [Button],
    }),
  ],
  component: SidePanel,
  title: "Shell/SidePanel",
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    opened: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<SidePanel>;

export const Default: Story = {
  args: {
    opened: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="position: relative; height: 100vh; overflow: hidden;">
        <bzk-side-panel [opened]="opened">
          <h2 bzk-side-panel-header>DE*DES*E1001251</h2>
          <p>Project any content into the panel body.</p>
        </bzk-side-panel>
      </div>
    `,
  }),
};

export const WithoutHeader: Story = {
  args: {
    opened: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="position: relative; height: 100vh; overflow: hidden;">
        <bzk-side-panel [opened]="opened">
          <p>
            Without an <code>[bzk-side-panel-header]</code> element, the header
            row (title + close button) is not rendered.
          </p>
        </bzk-side-panel>
      </div>
    `,
  }),
};

export const Toggleable: Story = {
  args: {
    opened: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="position: relative; height: 100vh; overflow: hidden; padding: 2rem;">
        <button bzk-button type="button" (click)="opened = true">
          Open panel
        </button>
        <bzk-side-panel [(opened)]="opened">
          <h2 bzk-side-panel-header>DE*DES*E1001251</h2>
          <p>Click the close button or the backdrop to dismiss the panel.</p>
        </bzk-side-panel>
      </div>
    `,
  }),
};
