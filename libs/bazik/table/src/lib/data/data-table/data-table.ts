import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  computed,
  contentChild,
  contentChildren,
  input,
  model,
  signal,
} from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Checkbox, type CheckboxState } from "../../checkbox/checkbox";
import { Icon } from "bazik/icons";
import { SimpleTable } from "../../simple/simple-table/simple-table";
import { TableFooter } from "../../simple/table-footer/table-footer";
import { TableHeader } from "../../simple/table-header/table-header";
import { providers } from "../../../providers";
import { BzkColumnDef } from "./columns/column-def";
import { BzkRowDef } from "./columns/row-def";
import { TableSortButton } from "./table-sort-button/table-sort-button";
import type { Sort, SortDirection } from "./sort";

declare const ngDevMode: boolean | undefined;

@Component({
  selector: "bzk-data-table",
  imports: [
    NgTemplateOutlet,
    Checkbox,
    Icon,
    SimpleTable,
    TableHeader,
    TableFooter,
    TableSortButton,
    TranslocoPipe,
  ],
  providers,
  template: `
    <div class="table-wrapper">
      <div class="table-scroll">
        <table bzk-simple-table>
          <thead bzk-table-header [withStickyHeader]="withStickyHeader()">
            <!-- Row 1: header labels -->
            <tr class="header-row">
              @if (withCheckbox()) {
                <th class="col-checkbox sticky-left">
                  <bzk-checkbox
                    [state]="headerCheckboxState()"
                    (stateChange)="toggleAll()"
                  />
                </th>
              }
              @for (col of orderedColumns(); track col.name()) {
                <th
                  class="col-data"
                  [style.min-width]="effectiveWidth(col)"
                  [style.width]="resizedWidth(col)"
                >
                  <span class="header-cell">
                    <ng-container
                      *ngTemplateOutlet="col.headerCell().template"
                    />
                    @if (sortableColumns() && col.sortable()) {
                      <bzk-table-sort-button
                        [state]="sortStateFor(col.name())"
                        (sortChange)="onSortChange(col.name(), $event)"
                      />
                    }
                  </span>
                  @if (resizableColumns()) {
                    <button
                      type="button"
                      class="col-resize-handle"
                      aria-label="Resize column"
                      tabindex="-1"
                      (pointerdown)="startResize($event, col.name())"
                    ></button>
                  }
                </th>
              }
              @if (withActions()) {
                <th
                  class="col-actions sticky-right"
                  [attr.rowspan]="withFilter() && hasAnyFilterCell() ? 2 : null"
                >
                  {{ actionsColumnLabel() || ("bzkTable.actions" | transloco) }}
                </th>
              }
            </tr>
            <!-- Row 2: filter cells -->
            @if (withFilter() && hasAnyFilterCell()) {
              <tr class="filter-row">
                @if (withCheckbox()) {
                  <th class="col-checkbox sticky-left"></th>
                }
                @for (col of orderedColumns(); track col.name()) {
                  <th
                    [style.min-width]="effectiveWidth(col)"
                    [style.width]="resizedWidth(col)"
                  >
                    @if (col.filterCell(); as fc) {
                      <ng-container *ngTemplateOutlet="fc.template" />
                    }
                  </th>
                }
              </tr>
            }
          </thead>
          <tbody>
            @for (row of rows(); track trackByFn(row)) {
              <tr [class.selected]="isSelected(row)">
                @if (withCheckbox()) {
                  <td class="col-checkbox sticky-left">
                    <bzk-checkbox
                      [state]="isSelected(row) ? 'checked' : 'unchecked'"
                      (stateChange)="toggleRow(row)"
                    />
                  </td>
                }
                @for (col of orderedColumns(); track col.name()) {
                  <td
                    [style.min-width]="effectiveWidth(col)"
                    [style.width]="resizedWidth(col)"
                  >
                    <ng-container
                      *ngTemplateOutlet="
                        col.cell().template;
                        context: { $implicit: row }
                      "
                    />
                  </td>
                }
                @if (withActions()) {
                  <td class="col-actions sticky-right">
                    @if (rowDef(); as rd) {
                      <ng-container
                        *ngTemplateOutlet="
                          rd.template;
                          context: { $implicit: row }
                        "
                      />
                    }
                  </td>
                }
              </tr>
            } @empty {
              <tr class="empty-row">
                <td class="empty-cell" [attr.colspan]="columnCount()">
                  <div class="empty-text">
                    {{ "bzkTable.noRows" | transloco }}
                  </div>
                </td>
              </tr>
            }
          </tbody>
          @if (hasAnyFooterCell()) {
            <tfoot>
              <tr class="footer-row">
                @if (withCheckbox()) {
                  <td class="col-checkbox sticky-left"></td>
                }
                @for (col of orderedColumns(); track col.name()) {
                  <td
                    [style.min-width]="effectiveWidth(col)"
                    [style.width]="resizedWidth(col)"
                  >
                    @if (col.footerCell(); as fc) {
                      <ng-container *ngTemplateOutlet="fc.template" />
                    }
                  </td>
                }
                @if (withActions()) {
                  <td class="col-actions sticky-right"></td>
                }
              </tr>
            </tfoot>
          }
        </table>
      </div>
      <footer bzk-table-footer>
        <div class="footer-left">
          @if (loading()) {
            <span class="footer-loading">
              <bzk-icon class="spinner" name="progress_activity" />
              {{ "bzkTable.loading" | transloco }}
            </span>
          }
        </div>
        <div class="footer-center">
          <ng-content select="bzk-table-pagination" />
        </div>
        <div class="footer-right">
          @if (showSelectionCount()) {
            <span class="footer-selection">{{
              "bzkTable.selected" | transloco: { count: selectedIds().size }
            }}</span>
          }
          @if (showRecordCount()) {
            <span class="footer-record-count">{{
              "bzkTable.showing"
                | transloco: { shown: rows().length, total: totalRecords() }
            }}</span>
          }
        </div>
      </footer>
    </div>
  `,
  styles: `
    :host {
      display: flex;
      min-width: 0;
      min-height: 0;
    }

    /* ── Wrapper ── */
    .table-wrapper {
      display: flex;
      flex-direction: column;
      min-height: 0;
      border: 1px solid var(--bzk-color-border-subtle);
      border-radius: var(--bzk-size-radius-100);
      overflow: hidden;
      width: 100%;
    }

    /* ── Scroll container ── */
    .table-scroll {
      overscroll-behavior-x: none; /* prevent lateral "bounce" */
      overflow-x: auto;
      overflow-y: auto;
      flex: 1;
    }

    /* ── Header cell ── */
    .header-cell {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    /* ── Empty state ── */
    .empty-cell {
      text-align: center;
      color: var(--bzk-color-foreground-secondary);
    }
    .empty-text {
      position: fixed;
      margin-top: -10px;
      left: 55%;
    }

    /* ── Column resize handle ── */
    th.col-data {
      position: relative;
    }

    .col-resize-handle {
      position: absolute;
      top: 0;
      right: -3px;
      width: 6px;
      height: 100%;
      padding: 0;
      margin: 0;
      border: 0;
      background: transparent;
      cursor: col-resize;
      touch-action: none;
      user-select: none;
      &:after {
        content: "";
        position: absolute;
        inset: -2px;
      }
    }

    .col-resize-handle:focus {
      outline: none;
    }
  `,
})
export class DataTable<T extends { id: string | number }> {
  rows = input.required<T[]>();
  displayedColumns = input.required<string[]>();
  totalRecords = input<number>(0);
  withCheckbox = input<boolean>(true);
  withActions = input<boolean>(true);
  withFilter = input<boolean>(true);
  withStickyHeader = input<boolean>(true);
  actionsColumnLabel = input<string>();
  loading = model<boolean>(false);
  showSelectionCount = input<boolean>(false);
  showRecordCount = input<boolean>(false);
  sortableColumns = input<boolean>(false);
  resizableColumns = input<boolean>(false);
  /**
   * When `true`, only one column can be sorted at a time — selecting a column
   * clears every other column's sort. When `false` (the default), sorts
   * accumulate into an ordered `Sort[]` (sort priority follows array order).
   */
  singleColumnSort = input<boolean>(false);

  /**
   * The active sort clauses, in priority order. Empty when no column is sorted.
   * Two-way bindable; the matching `sortChange` output emits whenever a sort
   * affordance is clicked.
   */
  sort = model<Sort[]>([]);

  readonly columnDefs = contentChildren(BzkColumnDef);
  readonly rowDef = contentChild(BzkRowDef);

  private readonly columnDefMap = computed(() => {
    const map = new Map<string, BzkColumnDef>();
    for (const def of this.columnDefs()) {
      const name = def.name();
      if (ngDevMode !== undefined && ngDevMode && map.has(name)) {
        console.warn(
          `[bzk-data-table] duplicate bzkColumnDef "${name}"; last one wins.`,
        );
      }
      map.set(name, def);
    }
    return map;
  });

  protected readonly orderedColumns = computed(() => {
    const map = this.columnDefMap();
    const out: BzkColumnDef[] = [];
    for (const name of this.displayedColumns()) {
      const def = map.get(name);
      if (def) {
        out.push(def);
      } else if (ngDevMode !== undefined && ngDevMode) {
        console.warn(
          `[bzk-data-table] displayedColumns references "${name}" but no <ng-container bzkColumnDef="${name}"> was projected.`,
        );
      }
    }
    return out;
  });

  protected readonly hasAnyFilterCell = computed(() =>
    this.orderedColumns().some((c) => !!c.filterCell()),
  );

  protected readonly hasAnyFooterCell = computed(() =>
    this.orderedColumns().some((c) => !!c.footerCell()),
  );

  /** Total number of rendered columns, used to span the empty-state cell. */
  protected readonly columnCount = computed(
    () =>
      this.orderedColumns().length +
      (this.withCheckbox() ? 1 : 0) +
      (this.withActions() ? 1 : 0),
  );

  selectedIds = signal<Set<T["id"]>>(new Set());

  headerCheckboxState = computed<CheckboxState>(() => {
    const size = this.selectedIds().size;
    if (size === 0) return "unchecked";
    if (size === this.rows().length) return "checked";
    return "undetermined";
  });

  /** The affordance state to show for `column`, given the current sort. */
  sortStateFor(column: string): SortDirection {
    return this.sort().find((s) => s.column === column)?.direction ?? "unset";
  }

  /** Apply the next state emitted by a column's sort affordance. */
  onSortChange(column: string, next: SortDirection) {
    const current = this.sort();
    if (next === "unset") {
      this.sort.set(current.filter((s) => s.column !== column));
      return;
    }
    if (this.singleColumnSort()) {
      this.sort.set([{ column, direction: next }]);
      return;
    }
    const clause: Sort = { column, direction: next };
    this.sort.set(
      current.some((s) => s.column === column)
        ? current.map((s) => (s.column === column ? clause : s))
        : [...current, clause],
    );
  }

  trackByFn(row: T): T["id"] {
    return row.id;
  }

  isSelected(row: T): boolean {
    return this.selectedIds().has(row.id);
  }

  toggleRow(row: T) {
    const next = new Set(this.selectedIds());
    if (next.has(row.id)) {
      next.delete(row.id);
    } else {
      next.add(row.id);
    }
    this.selectedIds.set(next);
  }

  toggleAll() {
    if (this.selectedIds().size === this.rows().length) {
      this.selectedIds.set(new Set());
    } else {
      this.selectedIds.set(new Set(this.rows().map((r) => r.id)));
    }
  }

  private readonly columnWidths = signal<Map<string, number>>(new Map());

  protected effectiveWidth(col: BzkColumnDef): string {
    const resized = this.columnWidths().get(col.name());
    if (resized !== undefined) return `${resized}px`;
    return col.width() ?? "160px";
  }

  protected resizedWidth(col: BzkColumnDef): string | null {
    const resized = this.columnWidths().get(col.name());
    return resized !== undefined ? `${resized}px` : null;
  }

  protected startResize(event: PointerEvent, name: string) {
    event.preventDefault();
    event.stopPropagation();

    const handle = event.currentTarget as HTMLElement;
    const th = handle.closest("th") as HTMLElement | null;
    if (!th) return;

    const startWidth = th.getBoundingClientRect().width;
    const startX = event.clientX;
    handle.setPointerCapture(event.pointerId);

    const onMove = (e: PointerEvent) => {
      const newWidth = Math.max(60, startWidth + (e.clientX - startX));
      const next = new Map(this.columnWidths());
      next.set(name, newWidth);
      this.columnWidths.set(next);
    };

    const cleanup = (e: PointerEvent) => {
      handle.releasePointerCapture(e.pointerId);
      handle.removeEventListener("pointermove", onMove);
      handle.removeEventListener("pointerup", cleanup);
      handle.removeEventListener("pointercancel", cleanup);
    };

    handle.addEventListener("pointermove", onMove);
    handle.addEventListener("pointerup", cleanup);
    handle.addEventListener("pointercancel", cleanup);
  }
}
