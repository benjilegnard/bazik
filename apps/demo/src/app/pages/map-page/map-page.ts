import { Component, signal } from "@angular/core";
import { Map } from "bazik/map";

@Component({
  imports: [Map],
  selector: "app-map-page",
  template: `
    <h2>Map Component</h2>
    <section class="demo-section">
      <bzk-map
        [zoomControls]="zoomEnabled()"
        [displayControls]="displayEnabled()"
      />
    </section>
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
      }
      .demo-section {
        flex: 1;
        min-height: 0;
        display: flex;
        margin-top: 1rem;
        padding: 1.5rem;
        background: #fff;
        border-radius: 8px;
      }
    `,
  ],
})
export class MapPage {
  zoomEnabled = signal<boolean>(true);
  displayEnabled = signal<boolean>(true);
}
