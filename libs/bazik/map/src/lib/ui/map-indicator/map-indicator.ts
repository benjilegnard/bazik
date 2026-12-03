import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from "@angular/core";

export type MapIndicatorType = "circle" | "location";

/** Data palette colors available for the circle indicator, backed by the `--bzk-color-data-*` tokens. */
export type MapIndicatorColor =
  | "blue"
  | "green"
  | "grey"
  | "orange"
  | "pink"
  | "purple"
  | "red"
  | "teal"
  | "yellow";

@Component({
  selector: "bzk-map-indicator",
  imports: [],
  template: `
    @switch (type()) {
      @case ("location") {
        <svg
          class="location"
          viewBox="0 0 40 53.3333"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M20 1.5C30.2173 1.5 38.5 9.78273 38.5 20C38.5 25.1869 36.5276 31.577 33.0771 37.5303C29.7972 43.1893 25.2611 48.3111 20.043 51.5557C15.3403 48.2986 10.7983 43.1668 7.37402 37.5068C3.75265 31.521 1.5 25.1446 1.5 20C1.5 9.78273 9.78273 1.5 20 1.5Z"
            fill="#322C01"
            stroke="white"
            stroke-width="3"
          />
          <circle cx="20" cy="20" r="10" fill="white" />
        </svg>
      }
      @default {
        <span class="circle" [style.background-color]="circleColor()"></span>
      }
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 0;
    }
    .circle {
      display: block;
      box-sizing: border-box;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2px solid white;
    }
    .location {
      display: block;
      width: 40px;
      height: 53.3333px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapIndicator {
  /** Color of the circle indicator, from the `--bzk-color-data-*` palette. */
  public color = input<MapIndicatorColor>("green");
  /** Indicator variant: a colored dot or a location pin. */
  public type = input<MapIndicatorType>("circle");

  protected circleColor = computed(
    () => `var(--bzk-color-data-${this.color()}-400-default)`,
  );
}
