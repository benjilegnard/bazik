import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal,
} from "@angular/core";
import { MapIconButton } from "../map-icon-button/map-icon-button";

@Component({
  selector: "bzk-map-buttons",
  imports: [MapIconButton],
  template: `
    <div class="projected" [class.hidden]="collapsed()">
      <ng-content select="button[bzk-map-icon-button]"></ng-content>
    </div>
    @if (expandable()) {
      @if (expanded()) {
        <span class="divider"></span>
      }
      <button
        bzk-map-icon-button
        icon="more_horiz"
        [active]="expanded()"
        (click)="toggle()"
      ></button>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--bzk-size-spacing-100);
      padding: var(--bzk-size-spacing-025);
      border-radius: var(--bzk-size-radius-300);
      border: 1px solid var(--context-chart-border-grid, #e9ebee);
      background: rgba(255, 255, 255, 0.24);
      backdrop-filter: blur(8px);
    }
    :host(.vertical) {
      flex-direction: column;
      gap: var(--bzk-size-spacing-050);
    }
    /* The projected buttons participate directly in the host flex layout. */
    .projected {
      display: contents;
    }
    .hidden {
      display: none;
    }
    .divider {
      flex: none;
      background: var(--context-chart-border-grid, #e9ebee);
    }
    :host(.horizontal) .divider {
      width: 1px;
      height: 24px;
    }
    :host(.vertical) .divider {
      width: 24px;
      height: 1px;
    }
  `,
  host: {
    "[class.expandable]": "expandable()",
    "[class.expanded]": "expanded()",
    "[class.vertical]": 'orientation() === "vertical"',
    "[class.horizontal]": 'orientation() !== "vertical"',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapButtons {
  public orientation = input<"horizontal" | "vertical">("horizontal");
  /** When true, projected buttons are hidden behind a "more" toggle button. */
  public expandable = input<boolean>(false);

  protected expanded = signal(false);
  protected collapsed = computed(() => this.expandable() && !this.expanded());

  protected toggle(): void {
    this.expanded.update((value) => !value);
  }
}
