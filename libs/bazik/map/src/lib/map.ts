import {
  afterNextRender,
  ApplicationRef,
  ChangeDetectionStrategy,
  Component,
  ComponentRef,
  createComponent,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  InjectionToken,
  input,
  OnDestroy,
  signal,
  viewChild,
} from "@angular/core";
import type {
  LngLatLike,
  Map as MapboxMap,
  Marker as MapboxMarker,
  MapOptions,
} from "mapbox-gl";
import { Loader } from "bazik/atoms";
import { MapButtons } from "./ui/map-buttons/map-buttons";
import { MapIconButton } from "./ui/map-icon-button/map-icon-button";
import {
  MapIndicator,
  type MapIndicatorColor,
} from "./ui/map-indicator/map-indicator";

export const MAPBOX_TOKEN = new InjectionToken<string>("MAPBOX_TOKEN");

/** A data point rendered on the map as a circle `bzk-map-indicator` marker. */
export interface MapMarker {
  /** Stable identity used to diff markers across updates. */
  id: string | number;
  /** Geographic position of the marker. */
  lngLat: LngLatLike;
  /** Indicator color. */
  color?: MapIndicatorColor;
}

let nextId = 0;

@Component({
  selector: "bzk-map",
  imports: [Loader, MapButtons, MapIconButton],
  template: `
    <div
      #mapContainer
      [id]="'map-container-' + uniqueId()"
      class="map-container"
      [class.hidden]="loading() || error()"
    ></div>
    @if (loading()) {
      <bzk-loader class="loading-icon" />
    }
    @if (error()) {
      <div class="error-container">{{ error() }}</div>
    }
    @if (interactive() && zoomControls()) {
      <bzk-map-buttons class="zoom-controls" orientation="vertical">
        <button
          bzk-map-icon-button
          icon="add"
          aria-label="Zoom in"
          (click)="zoomIn()"
        ></button>
        <button
          bzk-map-icon-button
          icon="remove"
          aria-label="Zoom out"
          (click)="zoomOut()"
        ></button>
      </bzk-map-buttons>
    }
    @if (interactive() && displayControls()) {
      <bzk-map-buttons class="display-controls" [expandable]="true">
        <button bzk-map-icon-button icon="circles_ext"></button>
        <button bzk-map-icon-button icon="warning_off"></button>
      </bzk-map-buttons>
    }
  `,

  styles: [
    `
      :host {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
        border: 1px solid var(--bzk-color-border-subtle);
        box-shadow: inset 10px black;
        position: relative;
      }
      div.map-container {
        width: 100%;
        height: 100%;
      }
      .loading-icon {
        position: absolute;
        color: var(--bzk-color-foreground-brand);
      }
      .error-container {
        position: absoute;
        color: var(--bzk-color-foreground-primary);
        justify-self: stretch;
      }
      .hidden {
        visibility: hidden;
      }
      .zoom-controls {
        position: absolute;
        bottom: var(--bzk-size-spacing-200);
        right: var(--bzk-size-spacing-200);
      }
      .display-controls {
        position: absolute;
        top: var(--bzk-size-spacing-200);
        right: var(--bzk-size-spacing-200);
      }
    `,
  ],
  providers: [
    {
      provide: MAPBOX_TOKEN,
      //useValue: "",
      useValue:
        "pk.eyJ1IjoiYi1sZWdyYW5kLW9uZXBvaW50IiwiYSI6ImNtbWQzamNyNzAwNW0ycHIwc3NnYzl1eGQifQ.AFoDGkUFnUnfUTsGrIboPQ",
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Map implements OnDestroy {
  protected mapContainer = viewChild<ElementRef>("mapContainer");
  protected mapboxToken = inject(MAPBOX_TOKEN);
  private appRef = inject(ApplicationRef);
  private environmentInjector = inject(EnvironmentInjector);
  public center = input<LngLatLike>([2.35, 48.85]);
  public zoom = input<number>(11);
  public interactive = input<boolean>(true);
  public mapboxOptions = input<Partial<MapOptions>>({});
  public zoomControls = input<boolean>(true);
  public displayControls = input<boolean>(true);
  /** Data points rendered on the map as circle `bzk-map-indicator` markers. */
  public markers = input<readonly MapMarker[]>([]);
  /** When true, renders a single location pin at the map's center position. */
  public uniqueLocation = input<boolean>(false);
  uniqueId = signal(nextId++);
  map!: MapboxMap;

  protected loading = signal(true);
  protected error = signal<string | undefined>(undefined);

  private mapboxgl?: typeof import("mapbox-gl").default;
  private mapReady = signal(false);
  private renderedMarkers = new globalThis.Map<
    MapMarker["id"],
    {
      marker: MapboxMarker;
      ref: ComponentRef<MapIndicator>;
    }
  >();
  private locationMarker?: {
    marker: MapboxMarker;
    ref: ComponentRef<MapIndicator>;
  };

  constructor() {
    // Keep the rendered markers in sync with the `markers` input.
    effect(() => this.syncMarkers());
    // Keep the unique location pin in sync with `uniqueLocation` / `center`.
    effect(() => this.syncLocationMarker());

    afterNextRender({
      mixedReadWrite: () => {
        if (!this.mapboxToken || !this.mapboxToken.length) {
          this.error.set("MAPBOX_TOKEN is not provided");
          this.loading.set(false);
          return;
        }
        import("mapbox-gl")
          .then(({ default: mapboxgl }) => {
            const mapContainer = this.mapContainer();
            if (!mapContainer) return;
            this.mapboxgl = mapboxgl;
            this.map = new mapboxgl.Map({
              attributionControl: false,
              logoPosition: "top-left",
              ...this.mapboxOptions(),
              ...this.interactionOptions(this.interactive()),
              accessToken: this.mapboxToken,
              container: mapContainer.nativeElement,
              center: this.center(),
              zoom: this.zoom(),
            });
            // HTML markers only need the map instance, not a loaded style.
            this.mapReady.set(true);
            this.map.on("load", () => {
              console.log("map loaded");
              this.loading.set(false);
              console.log(this.map.getStyle());
            });

            this.map.on("style.load", () => {
              this.map.setConfigProperty(
                "basemap",
                "showPointOfInterestLabels",
                false,
              );
              this.map.setConfigProperty("basemap", "showPlaceLabels", true);
              this.map.setConfigProperty("basemap", "showTransitLabels", false);
              this.map.setConfigProperty("basemap", "showRoadLabels", true); // optional
              this.map.setConfigProperty("basemap", "showLandmarkIcons", false); // 3.5+
            });
          })
          .catch((err) => {
            console.error(err);
            this.loading.set(false);
            this.error.set(err.message);

            //throw new Error("failed to load mapbox-gl library");
          });
      },
    });
  }

  protected zoomIn(): void {
    this.map?.zoomIn();
  }

  protected zoomOut(): void {
    this.map?.zoomOut();
  }

  /**
   * Reconciles the `markers` input with live `mapboxgl.Marker`s. Each marker's
   * DOM is a dynamically-created `MapIndicator` component instance.
   */
  private syncMarkers(): void {
    const markers = this.markers();
    // Track `mapReady` so this re-runs once the map exists.
    if (!this.mapReady() || !this.map || !this.mapboxgl) return;

    const next = new globalThis.Map(markers.map((m) => [m.id, m] as const));

    // Remove markers that are no longer present.
    for (const [id, entry] of this.renderedMarkers) {
      if (!next.has(id)) {
        entry.marker.remove();
        entry.ref.destroy();
        this.renderedMarkers.delete(id);
      }
    }

    // Add new markers and update existing ones.
    for (const data of markers) {
      let entry = this.renderedMarkers.get(data.id);

      if (!entry) {
        const ref = createComponent(MapIndicator, {
          environmentInjector: this.environmentInjector,
        });
        this.appRef.attachView(ref.hostView);
        // Position must be set before `addTo`, otherwise Mapbox projects an
        // undefined coordinate and throws.
        const marker = new this.mapboxgl.Marker({
          element: ref.location.nativeElement,
          anchor: "center",
        })
          .setLngLat(data.lngLat)
          .addTo(this.map);
        entry = { marker, ref };
        this.renderedMarkers.set(data.id, entry);
      }

      entry.ref.setInput("color", data.color ?? "green");
      entry.marker.setLngLat(data.lngLat);
    }
  }

  /**
   * Renders a single location pin at the map's center when `uniqueLocation`
   * is enabled, keeping it in sync with the `center` input.
   */
  private syncLocationMarker(): void {
    const show = this.uniqueLocation();
    const center = this.center();
    if (!this.mapReady() || !this.map || !this.mapboxgl) return;

    if (!show) {
      if (this.locationMarker) {
        this.locationMarker.marker.remove();
        this.locationMarker.ref.destroy();
        this.locationMarker = undefined;
      }
      return;
    }

    if (!this.locationMarker) {
      const ref = createComponent(MapIndicator, {
        environmentInjector: this.environmentInjector,
      });
      ref.setInput("type", "location");
      this.appRef.attachView(ref.hostView);
      const marker = new this.mapboxgl.Marker({
        element: ref.location.nativeElement,
        anchor: "bottom",
      })
        .setLngLat(center)
        .addTo(this.map);
      this.locationMarker = { marker, ref };
    } else {
      this.locationMarker.marker.setLngLat(center);
    }
  }

  private interactionOptions(enabled: boolean): Partial<MapOptions> {
    return {
      dragPan: enabled,
      scrollZoom: enabled,
      boxZoom: enabled,
      dragRotate: enabled,
      keyboard: enabled,
      touchZoomRotate: enabled,
    };
  }

  ngOnDestroy() {
    for (const { marker, ref } of this.renderedMarkers.values()) {
      marker.remove();
      ref.destroy();
    }
    this.renderedMarkers.clear();
    if (this.locationMarker) {
      this.locationMarker.marker.remove();
      this.locationMarker.ref.destroy();
      this.locationMarker = undefined;
    }
    if (this.map) {
      this.map.remove();
    }
  }
}
