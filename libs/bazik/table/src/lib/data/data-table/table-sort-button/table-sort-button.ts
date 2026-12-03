import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Icon } from "bazik/icons";
import { providers } from "../../../../providers";
import type { SortDirection } from "../sort";

/** The order the affordance cycles through on each click. */
const NEXT_STATE: Record<SortDirection, SortDirection> = {
  unset: "asc",
  asc: "desc",
  desc: "unset",
};

/**
 * A three-state sort affordance for a sortable column header. Shows no glyph
 * when `unset`, the `arrow_downward_alt` glyph pointing down for `desc`, and
 * rotated to point up for `asc`. Clicking cycles `unset → asc → desc → unset`
 * and emits the next state via `sortChange`.
 *
 * ```html
 * <bzk-table-sort-button [state]="state" (sortChange)="onSort($event)" />
 * ```
 */
@Component({
  selector: "bzk-table-sort-button",
  imports: [Icon, TranslocoPipe],
  providers,
  template: `
    <button
      class="sort-button"
      type="button"
      [class]="state()"
      [attr.aria-label]="ariaLabel() | transloco"
      (click)="cycle()"
    >
      <bzk-icon name="arrow_downward_alt" />
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    .sort-button {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      padding: 0;
      border: none;
      border-radius: var(--bzk-size-radius-rounded);
      background: transparent;
      cursor: pointer;
      color: var(--bzk-color-foreground-primary);
      transition:
        background 0.15s ease,
        opacity 0.15s ease,
        transform 0.15s ease;
      --icon-size: 18px;
      &:after {
        content: "";
        position: absolute;
        inset: 0;
      }
    }

    .sort-button:hover,
    .sort-button:focus-visible {
      background: rgba(0, 0, 0, 0.06);
    }

    .sort-button.desc bzk-icon {
      transform: rotate(0);
    }

    .sort-button.asc bzk-icon {
      transform: rotate(180deg);
    }
    .sort-button.unset bzk-icon {
      opacity: 0;
    }
    .sort-button.unset:hover bzk-icon,
    .sort-button.unset:focus-visible bzk-icon,
    .sort-button.unset bzk-icon:hover,
    .sort-button.unset bzk-icon:focus-visible {
      opacity: 0.5;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableSortButton {
  readonly state = input<SortDirection>("unset");
  readonly sortChange = output<SortDirection>();

  protected readonly ariaLabel = computed(() => {
    switch (this.state()) {
      case "asc":
        return "bzkTable.sort.ascending";
      case "desc":
        return "bzkTable.sort.descending";
      default:
        return "bzkTable.sort.label";
    }
  });

  protected cycle(): void {
    this.sortChange.emit(NEXT_STATE[this.state()]);
  }
}
