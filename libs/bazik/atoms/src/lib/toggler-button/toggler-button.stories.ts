import {
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  ConnectedPosition,
} from "@angular/cdk/overlay";
import type { Meta, StoryObj } from "@storybook/angular";
import { moduleMetadata } from "@storybook/angular";

import { ToggledBy } from "../toggled-by/toggled-by";

import { TogglerButton } from "./toggler-button";
import { IconComponent, TileComponent } from "@totalenergiescode/tds-angular";

const OVERLAY_POSITIONS: ConnectedPosition[] = [
  {
    originX: "start",
    originY: "bottom",
    overlayX: "start",
    overlayY: "top",
    offsetY: 8,
  },
];

const meta: Meta<TogglerButton> = {
  component: TogglerButton,
  title: "Atoms/TogglerButton",
  argTypes: {
    active: {
      control: "boolean",
    },
  },
};
export default meta;

type Story = StoryObj<TogglerButton>;

export const Default: Story = {
  args: { active: false },
  render: (args) => ({
    props: args,
    template: `<button evp-toggler-button [(active)]="active">Toggle me</button>`,
  }),
};

export const Active: Story = {
  args: { active: true },
  render: (args) => ({
    props: args,
    template: `<button evp-toggler-button [(active)]="active">Toggle me</button>`,
  }),
};

/**
 * The button only projects its content, so a label and a `<tds-icon>` can be
 * dropped straight in. The `gap` from the host styles spaces them apart.
 */
export const WithIcon: Story = {
  args: { active: false },
  decorators: [moduleMetadata({ imports: [IconComponent] })],
  render: (args) => ({
    props: args,
    template: `
      <button evp-toggler-button [(active)]="active">
        <span>Table settings</span>
        <tds-icon name="tune" size="sm" />
      </button>
    `,
  }),
};

export const WithToggledContent: Story = {
  decorators: [
    moduleMetadata({ imports: [TogglerButton, ToggledBy, TileComponent] }),
  ],
  render: () => ({
    styles: [
      `
        :host {
          display: flex;
          flex-direction: column;
align-items: start;
          gap: 24px;
        }
      `,
    ],
    template: `
      <button
        evp-toggler-button
        #toggle
        (click)="toggle.active.set(!toggle.active())"
      >
        Toggle content
      </button>
      <ng-template [evpToggledBy]="toggle">
        <div tds-tile>This content is shown when the button is active.</div>
      </ng-template>
    `,
  }),
};

/**
 * The toggler button only manages its `active` state and styling — it does not
 * render anything itself. Instead of the `[evpToggledBy]` directive, you can
 * wire `active` to anything, here a CDK connected overlay. The click handler
 * flips `active`, the overlay opens on `active()`, and a transparent backdrop
 * closes it.
 */
export const WithOverlay: Story = {
  decorators: [
    moduleMetadata({ imports: [CdkOverlayOrigin, CdkConnectedOverlay] }),
  ],
  render: () => ({
    props: { positions: OVERLAY_POSITIONS },
    template: `
      <button
        evp-toggler-button
        cdkOverlayOrigin
        #trigger="cdkOverlayOrigin"
        [(active)]="active"
        (click)="active = !active"
      >
        Toggle overlay
      </button>

      <ng-template
        cdkConnectedOverlay
        [cdkConnectedOverlayOrigin]="trigger"
        [cdkConnectedOverlayOpen]="active"
        [cdkConnectedOverlayPositions]="positions"
        [cdkConnectedOverlayHasBackdrop]="true"
        cdkConnectedOverlayBackdropClass="cdk-overlay-transparent-backdrop"
        (backdropClick)="active = false"
      >
        <div
          style="
            padding: 16px;
            border-radius: 8px;
            background: white;
            border: 1px solid var(--tds-color-border-subtle);
            box-shadow: var(--tds-shadow-md, 0 4px 12px rgba(0, 0, 0, 0.15));
          "
        >
          Overlay content rendered without the [evpToggledBy] directive.
        </div>
      </ng-template>
    `,
  }),
};
