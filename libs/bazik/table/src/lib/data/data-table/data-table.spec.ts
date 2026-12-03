import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Component, signal } from "@angular/core";

import { Input } from "../../input/input";
import {
  getTranslocoTestingModule,
  translocoTestingProviders,
} from "../../../testing/transloco-testing";
import { DataTable } from "./data-table";
import { DataTableModule } from "./data-table.module";
import type { Sort } from "./sort";

interface TestRow {
  id: string;
  name: string;
  value: number;
}

const ROWS: TestRow[] = [
  { id: "1", name: "Alpha", value: 10 },
  { id: "2", name: "Beta", value: 20 },
  { id: "3", name: "Gamma", value: 30 },
];

@Component({
  imports: [...DataTableModule, Input],
  template: `
    <bzk-data-table
      [rows]="rows()"
      [totalRecords]="totalRecords()"
      [displayedColumns]="displayedColumns()"
      [withFilter]="withFilter()"
      [withActions]="withActions()"
      [actionsColumnLabel]="actionsColumnLabel()"
      [showSelectionCount]="showSelectionCount()"
      [showRecordCount]="showRecordCount()"
      [sortableColumns]="sortableColumns()"
      [resizableColumns]="resizableColumns()"
      [singleColumnSort]="singleColumnSort()"
      (sortChange)="onSortChange($event)"
    >
      <ng-container
        bzkColumnDef="name"
        [width]="nameWidth()"
        [sortable]="nameSortable()"
      >
        <ng-template bzkHeaderCellDef>Name</ng-template>
        <ng-template bzkCellDef let-row>{{ row.name }}</ng-template>
        @if (showFilter()) {
          <ng-template bzkFilterCellDef>
            <input bzk-input type="text" placeholder="Filter name" />
          </ng-template>
        }
      </ng-container>
      <ng-container bzkColumnDef="value" [sortable]="true">
        <ng-template bzkHeaderCellDef>Value</ng-template>
        <ng-template bzkCellDef let-row>{{ row.value }}</ng-template>
        @if (showFooter()) {
          <ng-template bzkFooterCellDef>Total: {{ valueTotal() }}</ng-template>
        }
      </ng-container>

      @if (showRowActions()) {
        <ng-template bzkRowDef let-row>
          <bzk-table-actions>
            <button
              bzk-table-action-button
              type="button"
              icon="visibility"
              label="View"
            ></button>
            <button
              bzk-table-action-button
              type="button"
              icon="edit"
              label="Edit"
            ></button>
          </bzk-table-actions>
        </ng-template>
      }
    </bzk-data-table>
  `,
})
class TestHost {
  rows = signal<TestRow[]>(ROWS);
  totalRecords = signal(ROWS.length);
  displayedColumns = signal<string[]>(["name", "value"]);
  nameWidth = signal<string | undefined>(undefined);
  withFilter = signal(true);
  withActions = signal(true);
  actionsColumnLabel = signal("Actions");
  showFilter = signal(true);
  showRowActions = signal(true);
  showFooter = signal(false);
  showSelectionCount = signal(true);
  showRecordCount = signal(true);
  valueTotal = signal(60);
  sortableColumns = signal(false);
  resizableColumns = signal(false);
  singleColumnSort = signal(false);
  nameSortable = signal(true);
  lastSortChange: Sort[] | null = null;

  onSortChange(sort: Sort[]) {
    this.lastSortChange = sort;
  }
}

describe("DataTable", () => {
  let fixture: ComponentFixture<TestHost>;
  let host: TestHost;
  let table: DataTable<TestRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost, getTranslocoTestingModule()],
      providers: [...translocoTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
    table = fixture.debugElement.children[0].componentInstance;
  });

  it("should create", () => {
    expect(table).toBeTruthy();
  });

  describe("rendering", () => {
    it("should render one header label per displayed column plus actions", () => {
      const labels = fixture.nativeElement.querySelectorAll(
        ".header-row th:not(.col-checkbox)",
      );
      // 2 data columns + 1 "Actions" header
      expect(labels.length).toBe(3);
      expect(labels[0].textContent.trim()).toBe("Name");
      expect(labels[1].textContent.trim()).toBe("Value");
      expect(labels[2].textContent.trim()).toBe("Actions");
    });

    it("should render a filter input when a column declares bzkFilterCellDef", () => {
      const filterInputs =
        fixture.nativeElement.querySelectorAll(".filter-row input");
      expect(filterInputs.length).toBe(1);
    });

    it("should not render the filter row when no column declares bzkFilterCellDef", () => {
      host.showFilter.set(false);
      fixture.detectChanges();

      const filterRow = fixture.nativeElement.querySelector(".filter-row");
      expect(filterRow).toBeNull();
    });

    it("should not render the filter row when withFilter is false", () => {
      host.withFilter.set(false);
      fixture.detectChanges();

      const filterRow = fixture.nativeElement.querySelector(".filter-row");
      expect(filterRow).toBeNull();
    });

    it("should render one body row per data row", () => {
      const bodyRows = fixture.nativeElement.querySelectorAll("tbody tr");
      expect(bodyRows.length).toBe(ROWS.length);
    });

    it("should render cell values for each column", () => {
      const bodyRows = fixture.nativeElement.querySelectorAll("tbody tr");
      const firstRowCells = bodyRows[0].querySelectorAll(
        "td:not(.col-checkbox):not(.col-actions)",
      );
      expect(firstRowCells[0].textContent.trim()).toBe("Alpha");
      expect(firstRowCells[1].textContent.trim()).toBe("10");
    });

    it("should apply custom column width when provided", () => {
      host.nameWidth.set("240px");
      fixture.detectChanges();

      const headerCol = fixture.nativeElement.querySelector(
        ".header-row th:not(.col-checkbox):not(.col-actions)",
      );
      expect(headerCol.style.minWidth).toBe("240px");
    });

    it("should render footer with total records", () => {
      host.totalRecords.set(42);
      fixture.detectChanges();

      const info = fixture.nativeElement.querySelector(".footer-record-count");
      expect(info.textContent.trim()).toBe(
        `Showing ${ROWS.length} of 42 records`,
      );
    });

    it("should render projected bzkRowDef content per row when withActions is true", () => {
      const bodyRows = fixture.nativeElement.querySelectorAll("tbody tr");
      bodyRows.forEach((row: HTMLElement) => {
        expect(row.querySelector('button[aria-label="View"]')).toBeTruthy();
        expect(row.querySelector('button[aria-label="Edit"]')).toBeTruthy();
      });
    });

    it("should render empty actions cell when no bzkRowDef is projected", () => {
      host.showRowActions.set(false);
      fixture.detectChanges();

      const actionsCells =
        fixture.nativeElement.querySelectorAll("tbody .col-actions");
      // one per body row, but empty inside
      expect(actionsCells.length).toBe(ROWS.length);
      actionsCells.forEach((td: HTMLElement) => {
        expect(td.textContent?.trim()).toBe("");
      });
    });

    it("should render a custom actions header when actionsColumnLabel is provided", () => {
      host.actionsColumnLabel.set("Operations");
      fixture.detectChanges();

      const actionsHeader = fixture.nativeElement.querySelector(
        ".header-row th.col-actions",
      );
      expect(actionsHeader.textContent.trim()).toBe("Operations");
    });

    it("should not render a tfoot when no column declares bzkFooterCellDef", () => {
      const tfoot = fixture.nativeElement.querySelector("tfoot");
      expect(tfoot).toBeNull();
    });

    it("should render a tfoot with footer cells when a column declares bzkFooterCellDef", () => {
      host.showFooter.set(true);
      fixture.detectChanges();

      const tfoot = fixture.nativeElement.querySelector("tfoot");
      expect(tfoot).toBeTruthy();

      const footerCells = tfoot.querySelectorAll(
        "td:not(.col-checkbox):not(.col-actions)",
      );
      // 2 data columns; first column has no footer cell, second has "Total: 60"
      expect(footerCells.length).toBe(2);
      expect(footerCells[0].textContent.trim()).toBe("");
      expect(footerCells[1].textContent.trim()).toBe("Total: 60");
    });

    it("should drop the actions column entirely when withActions is false", () => {
      host.withActions.set(false);
      fixture.detectChanges();

      const actionsCells =
        fixture.nativeElement.querySelectorAll(".col-actions");
      expect(actionsCells.length).toBe(0);
    });
  });

  describe("displayedColumns", () => {
    it("should drive column order", () => {
      host.displayedColumns.set(["value", "name"]);
      fixture.detectChanges();

      const labels = fixture.nativeElement.querySelectorAll(
        ".header-row th:not(.col-checkbox):not(.col-actions)",
      );
      expect(labels[0].textContent.trim()).toBe("Value");
      expect(labels[1].textContent.trim()).toBe("Name");
    });

    it("should drive column inclusion (subset)", () => {
      host.displayedColumns.set(["name"]);
      fixture.detectChanges();

      const labels = fixture.nativeElement.querySelectorAll(
        ".header-row th:not(.col-checkbox):not(.col-actions)",
      );
      expect(labels.length).toBe(1);
      expect(labels[0].textContent.trim()).toBe("Name");
    });

    it("should skip unknown column names and warn in dev mode", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      host.displayedColumns.set(["name", "ghost"]);
      fixture.detectChanges();

      const labels = fixture.nativeElement.querySelectorAll(
        ".header-row th:not(.col-checkbox):not(.col-actions)",
      );
      expect(labels.length).toBe(1);
      expect(warn).toHaveBeenCalled();
      warn.mockRestore();
    });
  });

  describe("selectedIds", () => {
    it("should start with empty selection", () => {
      expect(table.selectedIds().size).toBe(0);
    });

    it("should select a row via toggleRow", () => {
      table.toggleRow(ROWS[0]);
      expect(table.selectedIds().has("1")).toBe(true);
      expect(table.selectedIds().size).toBe(1);
    });

    it("should deselect a row via toggleRow", () => {
      table.toggleRow(ROWS[0]);
      table.toggleRow(ROWS[0]);
      expect(table.selectedIds().has("1")).toBe(false);
      expect(table.selectedIds().size).toBe(0);
    });

    it("should support multiple selections", () => {
      table.toggleRow(ROWS[0]);
      table.toggleRow(ROWS[2]);
      expect(table.selectedIds().size).toBe(2);
      expect(table.selectedIds().has("1")).toBe(true);
      expect(table.selectedIds().has("3")).toBe(true);
    });

    it("should report isSelected correctly", () => {
      expect(table.isSelected(ROWS[0])).toBe(false);
      table.toggleRow(ROWS[0]);
      expect(table.isSelected(ROWS[0])).toBe(true);
      expect(table.isSelected(ROWS[1])).toBe(false);
    });
  });

  describe("toggleAll", () => {
    it("should select all rows when none are selected", () => {
      table.toggleAll();
      expect(table.selectedIds().size).toBe(3);
      expect(table.selectedIds().has("1")).toBe(true);
      expect(table.selectedIds().has("2")).toBe(true);
      expect(table.selectedIds().has("3")).toBe(true);
    });

    it("should deselect all rows when all are selected", () => {
      table.toggleAll();
      table.toggleAll();
      expect(table.selectedIds().size).toBe(0);
    });

    it("should select all rows when only some are selected", () => {
      table.toggleRow(ROWS[1]);
      table.toggleAll();
      expect(table.selectedIds().size).toBe(3);
    });
  });

  describe("headerCheckboxState", () => {
    it("should be unchecked when nothing is selected", () => {
      expect(table.headerCheckboxState()).toBe("unchecked");
    });

    it("should be undetermined when some rows are selected", () => {
      table.toggleRow(ROWS[0]);
      expect(table.headerCheckboxState()).toBe("undetermined");
    });

    it("should be checked when all rows are selected", () => {
      table.toggleAll();
      expect(table.headerCheckboxState()).toBe("checked");
    });
  });

  describe("DOM integration", () => {
    it("should add selected class to tr when row is selected", () => {
      table.toggleRow(ROWS[0]);
      fixture.detectChanges();

      const rows = fixture.nativeElement.querySelectorAll("tbody tr");
      expect(rows[0].classList.contains("selected")).toBe(true);
      expect(rows[1].classList.contains("selected")).toBe(false);
    });

    it("should update footer selection count", () => {
      table.toggleRow(ROWS[0]);
      table.toggleRow(ROWS[2]);
      fixture.detectChanges();

      const footer: HTMLElement =
        fixture.nativeElement.querySelector(".footer-selection");
      expect(footer.textContent).toContain("2 records selected");
    });

    it("should toggle row when clicking checkbox in body", () => {
      const checkbox: HTMLInputElement = fixture.nativeElement.querySelectorAll(
        "tbody bzk-checkbox input[type='checkbox']",
      )[0];
      checkbox.click();
      fixture.detectChanges();

      expect(table.selectedIds().has("1")).toBe(true);

      checkbox.click();
      fixture.detectChanges();

      expect(table.selectedIds().has("1")).toBe(false);
    });

    it("should display record count in footer", () => {
      const count: HTMLElement = fixture.nativeElement.querySelector(
        ".footer-record-count",
      );
      expect(count.textContent).toContain("Showing 3 of 3 records");
    });

    it("should show loading spinner when loading", () => {
      table.loading.set(true);
      fixture.detectChanges();

      const loading = fixture.nativeElement.querySelector(".footer-loading");
      expect(loading).toBeTruthy();
      expect(loading.textContent).toContain("Loading...");
    });

    it("should hide loading spinner when not loading", () => {
      const loading = fixture.nativeElement.querySelector(".footer-loading");
      expect(loading).toBeNull();
    });
  });

  describe("resizing", () => {
    const resizeHandles = (): NodeListOf<HTMLButtonElement> =>
      fixture.nativeElement.querySelectorAll(".header-row .col-resize-handle");

    const createPointerEvent = (
      type: string,
      clientX: number,
      pointerId = 1,
    ): Event => {
      const event = new Event(type, { bubbles: true });
      Object.defineProperties(event, {
        clientX: { value: clientX },
        pointerId: { value: pointerId },
      });
      return event;
    };

    it("should not render resize handles when resizableColumns is false", () => {
      expect(resizeHandles().length).toBe(0);
    });

    it("should render one resize handle per data column when enabled", () => {
      host.resizableColumns.set(true);
      fixture.detectChanges();

      expect(resizeHandles().length).toBe(2);
    });

    it("should update a column width while dragging its resize handle", () => {
      host.resizableColumns.set(true);
      fixture.detectChanges();

      const handle = resizeHandles()[0];
      const headerCell = handle.closest("th") as HTMLElement;
      vi.spyOn(headerCell, "getBoundingClientRect").mockReturnValue({
        width: 160,
      } as DOMRect);
      const setPointerCapture = vi.fn();
      const releasePointerCapture = vi.fn();
      handle.setPointerCapture = setPointerCapture;
      handle.releasePointerCapture = releasePointerCapture;

      table["startResize"](
        {
          preventDefault: vi.fn(),
          stopPropagation: vi.fn(),
          currentTarget: handle,
          clientX: 100,
          pointerId: 7,
        } as unknown as PointerEvent,
        "name",
      );

      handle.dispatchEvent(createPointerEvent("pointermove", 140, 7));
      fixture.detectChanges();

      expect(setPointerCapture).toHaveBeenCalledWith(7);
      expect(headerCell.style.width).toBe("200px");
      expect(headerCell.style.minWidth).toBe("200px");

      const filterCell = fixture.nativeElement.querySelectorAll(
        ".filter-row th:not(.col-checkbox)",
      )[0] as HTMLElement;
      const bodyCell = fixture.nativeElement.querySelectorAll(
        "tbody tr:first-child td:not(.col-checkbox):not(.col-actions)",
      )[0] as HTMLElement;
      expect(filterCell.style.width).toBe("200px");
      expect(bodyCell.style.width).toBe("200px");

      handle.dispatchEvent(createPointerEvent("pointerup", 140, 7));
      expect(releasePointerCapture).toHaveBeenCalledWith(7);
    });

    it("should clamp resized columns to a minimum width of 60px", () => {
      host.resizableColumns.set(true);
      fixture.detectChanges();

      const handle = resizeHandles()[0];
      const headerCell = handle.closest("th") as HTMLElement;
      vi.spyOn(headerCell, "getBoundingClientRect").mockReturnValue({
        width: 100,
      } as DOMRect);
      handle.setPointerCapture = vi.fn();
      handle.releasePointerCapture = vi.fn();

      table["startResize"](
        {
          preventDefault: vi.fn(),
          stopPropagation: vi.fn(),
          currentTarget: handle,
          clientX: 100,
          pointerId: 9,
        } as unknown as PointerEvent,
        "name",
      );

      handle.dispatchEvent(createPointerEvent("pointermove", 0, 9));
      fixture.detectChanges();

      expect(headerCell.style.width).toBe("60px");

      handle.dispatchEvent(createPointerEvent("pointercancel", 0, 9));
    });
  });

  describe("sorting", () => {
    const sortButtons = (): NodeListOf<HTMLButtonElement> =>
      fixture.nativeElement.querySelectorAll(".header-row .sort-button");

    it("should not render sort buttons when sortableColumns is false", () => {
      expect(sortButtons().length).toBe(0);
    });

    it("should render a sort button only for sortable columns when enabled", () => {
      host.sortableColumns.set(true);
      host.nameSortable.set(false);
      fixture.detectChanges();

      // name not sortable, value sortable → exactly one button
      expect(sortButtons().length).toBe(1);
    });

    it("should render a sort button for each sortable column", () => {
      host.sortableColumns.set(true);
      fixture.detectChanges();

      // both name and value are sortable
      expect(sortButtons().length).toBe(2);
    });

    it("should update the sort signal and emit on click", () => {
      host.sortableColumns.set(true);
      fixture.detectChanges();

      sortButtons()[0].click(); // name → asc
      fixture.detectChanges();

      expect(table.sort()).toEqual([{ column: "name", direction: "asc" }]);
      expect(host.lastSortChange).toEqual([
        { column: "name", direction: "asc" },
      ]);
    });

    it("should cycle a column asc → desc → unset on repeated clicks", () => {
      host.sortableColumns.set(true);
      fixture.detectChanges();

      const nameButton = sortButtons()[0];
      nameButton.click();
      fixture.detectChanges();
      expect(table.sort()).toEqual([{ column: "name", direction: "asc" }]);

      nameButton.click();
      fixture.detectChanges();
      expect(table.sort()).toEqual([{ column: "name", direction: "desc" }]);

      nameButton.click();
      fixture.detectChanges();
      expect(table.sort()).toEqual([]);
      expect(host.lastSortChange).toEqual([]);
    });

    it("should accumulate sorts across columns by default (multi-column)", () => {
      host.sortableColumns.set(true);
      fixture.detectChanges();

      sortButtons()[0].click(); // name → asc
      fixture.detectChanges();
      sortButtons()[1].click(); // value → asc, name kept
      fixture.detectChanges();

      // both retained, in click order (priority)
      expect(table.sort()).toEqual([
        { column: "name", direction: "asc" },
        { column: "value", direction: "asc" },
      ]);
      const buttons = sortButtons();
      expect(buttons[0].className).toContain("asc");
      expect(buttons[1].className).toContain("asc");
    });

    it("should keep a column's position when its direction changes", () => {
      host.sortableColumns.set(true);
      fixture.detectChanges();

      sortButtons()[0].click(); // name → asc
      fixture.detectChanges();
      sortButtons()[1].click(); // value → asc
      fixture.detectChanges();
      sortButtons()[0].click(); // name → desc (stays first)
      fixture.detectChanges();

      expect(table.sort()).toEqual([
        { column: "name", direction: "desc" },
        { column: "value", direction: "asc" },
      ]);
    });

    it("should remove only the unset column from the array", () => {
      host.sortableColumns.set(true);
      fixture.detectChanges();

      sortButtons()[0].click(); // name → asc
      fixture.detectChanges();
      sortButtons()[1].click(); // value → asc
      fixture.detectChanges();
      sortButtons()[0].click(); // name → desc
      fixture.detectChanges();
      sortButtons()[0].click(); // name → unset (removed)
      fixture.detectChanges();

      expect(table.sort()).toEqual([{ column: "value", direction: "asc" }]);
    });

    describe("singleColumnSort", () => {
      beforeEach(() => {
        host.sortableColumns.set(true);
        host.singleColumnSort.set(true);
        fixture.detectChanges();
      });

      it("should switch the active column to the newly clicked one", () => {
        sortButtons()[0].click(); // name → asc
        fixture.detectChanges();
        expect(table.sort()).toEqual([{ column: "name", direction: "asc" }]);

        sortButtons()[1].click(); // value → asc, name reset
        fixture.detectChanges();
        expect(table.sort()).toEqual([{ column: "value", direction: "asc" }]);
      });

      it("should unset every other column's affordance when one is selected", () => {
        const buttons = sortButtons();
        buttons[0].click(); // name → asc
        fixture.detectChanges();
        expect(buttons[0].className).toContain("asc");
        expect(buttons[1].className).toContain("unset");

        buttons[1].click(); // value → asc; name must revert to unset
        fixture.detectChanges();
        expect(buttons[0].className).toContain("unset");
        expect(buttons[1].className).toContain("asc");
      });
    });

    it("should report the affordance state for a column via sortStateFor", () => {
      table.sort.set([{ column: "value", direction: "desc" }]);
      expect(table.sortStateFor("value")).toBe("desc");
      expect(table.sortStateFor("name")).toBe("unset");
    });
  });
});
