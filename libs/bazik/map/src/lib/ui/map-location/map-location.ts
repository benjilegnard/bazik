import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "bzk-map-location",
  imports: [],
  template: ` <p>map-location works!</p> `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapLocation {}
