import type { Meta, StoryObj } from "@storybook/angular-vite";
import { expect, userEvent, waitFor } from "storybook/test";
import { Map, type MapMarker } from "./map";

const meta: Meta<Map> = {
  component: Map,
  title: "Map/Map",
};
export default meta;

type Story = StoryObj<Map>;

export const Basic: Story = {
  args: {
    center: [2.35, 48.85],
    zoom: 11,
    zoomControls: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 874px; height: 436px;">
        <bzk-map [center]="center" [zoom]="zoom" [zoomControls]="zoomControls" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector(".mapboxgl-canvas"),
      ).toBeInTheDocument(),
    );
  },
};

export const WithZoomControls: Story = {
  args: {
    center: [2.35, 48.85],
    zoom: 11,
    zoomControls: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 874px; height: 436px;">
        <bzk-map [center]="center" [zoom]="zoom" [zoomControls]="zoomControls" />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector(".mapboxgl-canvas"),
      ).toBeInTheDocument(),
    );
    const zoomIn = canvasElement.querySelector(
      '.zoom-controls button[aria-label="Zoom in"]',
    );
    const zoomOut = canvasElement.querySelector(
      '.zoom-controls button[aria-label="Zoom out"]',
    );
    await expect(zoomIn).toBeInTheDocument();
    await expect(zoomOut).toBeInTheDocument();
  },
};

export const WithDisplayControls: Story = {
  args: {
    center: [2.35, 48.85],
    zoom: 11,
    zoomControls: false,
    displayControls: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 874px; height: 436px;">
        <bzk-map
          [center]="center"
          [zoom]="zoom"
          [zoomControls]="zoomControls"
          [displayControls]="displayControls"
        />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector(".mapboxgl-canvas"),
      ).toBeInTheDocument(),
    );

    // Collapsed: only the "more" toggle is shown.
    const projected = canvasElement.querySelector<HTMLElement>(
      ".display-controls .projected",
    );
    await expect(projected?.classList.contains("hidden")).toBe(true);

    const toggle = canvasElement.querySelector<HTMLButtonElement>(
      ".display-controls > button[bzk-map-icon-button]",
    );
    await expect(toggle).toBeInTheDocument();

    // Expanding reveals the projected display buttons.
    await userEvent.click(toggle!);
    await waitFor(() =>
      expect(projected?.classList.contains("hidden")).toBe(false),
    );
  },
};

const MARKER_COUNT = 42;

const PARIS_CENTER: [number, number] = [2.3387, 48.8606];

const MARKER_COLORS: NonNullable<MapMarker["color"]>[] = [
  "blue",
  "green",
  "grey",
  "orange",
  "pink",
  "purple",
  "red",
  "teal",
  "yellow",
];

function randomMarkers(count: number): MapMarker[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    lngLat: [
      PARIS_CENTER[0] + (Math.random() - 0.5) * 0.12,
      PARIS_CENTER[1] + (Math.random() - 0.5) * 0.06,
    ],
    color: MARKER_COLORS[Math.floor(Math.random() * MARKER_COLORS.length)],
  }));
}

const SAMPLE_MARKERS: MapMarker[] = randomMarkers(MARKER_COUNT);

export const WithMarkers: Story = {
  args: {
    center: [2.3387, 48.8606],
    zoom: 12,
    zoomControls: true,
    displayControls: true,
    markers: SAMPLE_MARKERS,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 874px; height: 436px;">
        <bzk-map
          [center]="center"
          [zoom]="zoom"
          [zoomControls]="zoomControls"
          [displayControls]="displayControls"
          [markers]="markers"
        />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector(".mapboxgl-canvas"),
      ).toBeInTheDocument(),
    );
    // Mapbox uses each indicator host as the marker element directly.
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll("bzk-map-indicator.mapboxgl-marker")
          .length,
      ).toBe(SAMPLE_MARKERS.length),
    );
  },
};

export const WithUniqueLocation: Story = {
  args: {
    center: PARIS_CENTER,
    zoom: 12,
    zoomControls: false,
    displayControls: false,
    uniqueLocation: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 874px; height: 436px;">
        <bzk-map
          [center]="center"
          [zoom]="zoom"
          [zoomControls]="zoomControls"
          [displayControls]="displayControls"
          [uniqueLocation]="uniqueLocation"
          [markers]="markers"
        />
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelector(".mapboxgl-canvas"),
      ).toBeInTheDocument(),
    );
    // Exactly one location pin is rendered at the center.
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll(
          "bzk-map-indicator.mapboxgl-marker:has(.location)",
        ).length,
      ).toBe(1),
    );
    // Plus the circle markers.
    await expect(
      canvasElement.querySelectorAll(
        "bzk-map-indicator.mapboxgl-marker:has(.circle)",
      ).length,
    ).toBe(MARKER_COUNT);
  },
};

export const WithoutInteractions: Story = {
  args: {
    center: [2.35, 48.85],
    zoom: 11,
    interactive: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 874px; height: 436px;">
        <bzk-map [center]="center" [zoom]="zoom" [interactive]="interactive" />
      </div>
    `,
  }),
};
