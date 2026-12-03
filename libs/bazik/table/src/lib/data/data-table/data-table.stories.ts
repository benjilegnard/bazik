import { JsonPipe } from "@angular/common";
import { provideTransloco } from "@jsverse/transloco";
import { provideTranslocoMessageformat } from "@jsverse/transloco-messageformat";
import {
  applicationConfig,
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";
import { LANGS } from "bazik/core";
import { expect } from "storybook/test";
import { Input } from "../../input/input";
import { DataTableModule } from "./data-table.module";

type Row = {
  id: string;
  name: string;
  status: string;
  value: number;
  updatedAt: string;
};

const ROWS: Row[] = [
  {
    id: "1",
    name: "Alpha",
    status: "Active",
    value: 10,
    updatedAt: "2026-05-10",
  },
  {
    id: "2",
    name: "Beta",
    status: "Pending",
    value: 20,
    updatedAt: "2026-05-12",
  },
  {
    id: "3",
    name: "Gamma",
    status: "Archived",
    value: 30,
    updatedAt: "2026-04-22",
  },
  {
    id: "4",
    name: "Delta",
    status: "Active",
    value: 40,
    updatedAt: "2026-05-15",
  },
  {
    id: "5",
    name: "Epsilon",
    status: "Active",
    value: 50,
    updatedAt: "2026-05-18",
  },
];

const DEFAULT_COLUMNS = ["name", "status", "value", "updatedAt"];

const COLUMNS_TEMPLATE = `
  <ng-container bzkColumnDef="name" width="200px">
    <ng-template bzkHeaderCellDef>Name</ng-template>
    <ng-template bzkCellDef let-row>{{ row.name }}</ng-template>
    <ng-template bzkFilterCellDef>
      <input bzk-input type="text" placeholder="Filter name" />
    </ng-template>
  </ng-container>
  <ng-container bzkColumnDef="status">
    <ng-template bzkHeaderCellDef>Status</ng-template>
    <ng-template bzkCellDef let-row>{{ row.status }}</ng-template>
  </ng-container>
  <ng-container bzkColumnDef="value" width="120px">
    <ng-template bzkHeaderCellDef>Value</ng-template>
    <ng-template bzkCellDef let-row>{{ row.value }}</ng-template>
  </ng-container>
  <ng-container bzkColumnDef="updatedAt" width="200px">
    <ng-template bzkHeaderCellDef>Updated at</ng-template>
    <ng-template bzkCellDef let-row>{{ row.updatedAt }}</ng-template>
  </ng-container>
`;

const ROW_ACTIONS_TEMPLATE = `
  <ng-template bzkRowDef let-row>
    <bzk-table-actions>
      <button bzk-table-action-button type="button" icon="visibility" label="View"></button>
      <button bzk-table-action-button type="button" icon="edit" label="Edit"></button>
    </bzk-table-actions>
  </ng-template>
`;

const COLUMNS_TEMPLATE_NO_FILTER = COLUMNS_TEMPLATE.replace(
  /<ng-template bzkFilterCellDef>[\s\S]*?<\/ng-template>/,
  "",
);

const baseTemplate = (inner: string, trailing = "") => `
  <bzk-data-table
    [rows]="rows"
    [totalRecords]="totalRecords"
    [displayedColumns]="displayedColumns"
    [withCheckbox]="withCheckbox"
    [withActions]="withActions"
    [withFilter]="withFilter"
    [loading]="loading"
  >
    ${inner}
    ${trailing}
  </bzk-data-table>
`;

type Args = {
  rows: Row[];
  totalRecords: number;
  displayedColumns: string[];
  withCheckbox: boolean;
  withActions: boolean;
  withFilter: boolean;
  loading: boolean;
};

const meta: Meta<Args> = {
  title: "Table/DataTable",
  decorators: [
    applicationConfig({
      providers: [
        // The `bzkTable` scope (and its loader) is provided by the DataTable
        // component itself; here we only wire the root Transloco engine and
        // the messageformat transpiler its ICU keys rely on.
        provideTransloco({
          config: {
            availableLangs: [...LANGS],
            defaultLang: "en-US",
            reRenderOnLangChange: true,
          },
        }),
        provideTranslocoMessageformat({ locales: [...LANGS] }),
      ],
    }),
    moduleMetadata({
      imports: [...DataTableModule, Input, JsonPipe],
    }),
  ],
  args: {
    rows: ROWS,
    totalRecords: ROWS.length,
    displayedColumns: DEFAULT_COLUMNS,
    withCheckbox: true,
    withActions: true,
    withFilter: true,
    loading: false,
  },
};
export default meta;

type Story = StoryObj<Args>;

/**
 * Default `<bzk-data-table>` with checkbox column, projected row actions,
 * filter row and footer. Columns are declared via `<ng-container bzkColumnDef>`
 * children; `displayedColumns` drives order.
 */
export const Basic: Story = {
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE),
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Alpha")).toBeTruthy();
    await expect(canvas.getAllByRole("row").length).toBe(2 + ROWS.length);
  },
};

/**
 * When `rows` is empty, the `@empty` block renders a single full-width row
 * with the translated "No data to display" message.
 */
export const Empty: Story = {
  args: { rows: [], totalRecords: 0 },
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE),
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("No data to display")).toBeTruthy();
  },
};

/**
 * `loading` is a `model()` input — flip it from anywhere and the spinner
 * appears in the footer-left slot.
 */
export const Loading: Story = {
  args: { loading: true },
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE),
  }),
};

/** Drop the leading checkbox column with `withCheckbox="false"`. */
export const WithoutCheckbox: Story = {
  args: { withCheckbox: false },
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE),
  }),
};

/**
 * Drop the trailing actions column with `withActions="false"`.
 */
export const WithoutActions: Story = {
  args: { withActions: false },
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE),
  }),
};

/**
 * Hide the per-column filter row with `withFilter="false"`. The actions
 * header drops its `rowspan` so the header stays single-row.
 */
export const WithoutFilter: Story = {
  args: { withFilter: false },
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE),
  }),
};

/**
 * `withFilter` is on but no column declares `bzkFilterCellDef` — the filter
 * row collapses and no second header row is rendered.
 */
export const NoFilterCells: Story = {
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE_NO_FILTER + ROW_ACTIONS_TEMPLATE),
  }),
};

/**
 * Project an `<ng-template bzkFooterCellDef>` inside any column to render a
 * `<tfoot>` row beneath the body. Cells without a footer template stay
 * empty. Common use case: totals / summary row.
 */
export const WithFooterCells: Story = {
  render: (args) => ({
    props: {
      ...args,
      valueTotal: args.rows.reduce((sum, r) => sum + r.value, 0),
    },
    template: baseTemplate(
      `
      <ng-container bzkColumnDef="name" width="200px">
        <ng-template bzkHeaderCellDef>Name</ng-template>
        <ng-template bzkCellDef let-row>{{ row.name }}</ng-template>
        <ng-template bzkFooterCellDef>Total</ng-template>
      </ng-container>
      <ng-container bzkColumnDef="status">
        <ng-template bzkHeaderCellDef>Status</ng-template>
        <ng-template bzkCellDef let-row>{{ row.status }}</ng-template>
      </ng-container>
      <ng-container bzkColumnDef="value" width="120px">
        <ng-template bzkHeaderCellDef>Value</ng-template>
        <ng-template bzkCellDef let-row>{{ row.value }}</ng-template>
        <ng-template bzkFooterCellDef>{{ valueTotal }}</ng-template>
      </ng-container>
      <ng-container bzkColumnDef="updatedAt" width="200px">
        <ng-template bzkHeaderCellDef>Updated at</ng-template>
        <ng-template bzkCellDef let-row>{{ row.updatedAt }}</ng-template>
      </ng-container>
      ` + ROW_ACTIONS_TEMPLATE,
    ),
  }),
};

/**
 * `displayedColumns` drives both inclusion and order. Here the same column
 * defs are declared but only two columns render, in reversed order.
 */
export const ReorderedColumns: Story = {
  args: { displayedColumns: ["status", "name"] },
  render: (args) => ({
    props: args,
    template: baseTemplate(COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE),
  }),
};

/**
 * Opt into sorting with `[sortableColumns]="true"` on the table and
 * `[sortable]="true"` on the columns that should expose the affordance.
 * Clicking an arrow cycles `unset → asc → desc → unset`. By default sorts
 * accumulate into an ordered `Sort[]` (multi-column); add
 * `[singleColumnSort]="true"` to keep only one active column at a time. The
 * current value is shown below via the two-way bound `sort`.
 */
export const Sortable: Story = {
  render: (args) => ({
    props: {
      ...args,
      sort: [],
    },
    template: `
      <p style="margin: 0 0 12px; font: 14px/1.4 sans-serif;">
        Current sort: <code>{{ sort | json }}</code>
      </p>
      <bzk-data-table
        [rows]="rows"
        [totalRecords]="totalRecords"
        [displayedColumns]="displayedColumns"
        [withCheckbox]="withCheckbox"
        [withActions]="withActions"
        [withFilter]="withFilter"
        [loading]="loading"
        [sortableColumns]="true"
        [(sort)]="sort"
      >
        <ng-container bzkColumnDef="name" width="200px" [sortable]="true">
          <ng-template bzkHeaderCellDef>Name</ng-template>
          <ng-template bzkCellDef let-row>{{ row.name }}</ng-template>
        </ng-container>
        <ng-container bzkColumnDef="status">
          <ng-template bzkHeaderCellDef>Status</ng-template>
          <ng-template bzkCellDef let-row>{{ row.status }}</ng-template>
        </ng-container>
        <ng-container bzkColumnDef="value" width="120px" [sortable]="true">
          <ng-template bzkHeaderCellDef>Value</ng-template>
          <ng-template bzkCellDef let-row>{{ row.value }}</ng-template>
        </ng-container>
        <ng-container bzkColumnDef="updatedAt" width="200px">
          <ng-template bzkHeaderCellDef>Updated at</ng-template>
          <ng-template bzkCellDef let-row>{{ row.updatedAt }}</ng-template>
        </ng-container>
        ${ROW_ACTIONS_TEMPLATE}
      </bzk-data-table>
    `,
  }),
};

/**
 * `<bzk-table-pagination>` is content-projected into the footer-center
 * slot. The host owns paging state and feeds rows down.
 */
export const WithPagination: Story = {
  args: { totalRecords: 50 },
  render: (args) => ({
    props: args,
    template: baseTemplate(
      COLUMNS_TEMPLATE + ROW_ACTIONS_TEMPLATE,
      `<bzk-table-pagination
        [currentPage]="0"
        [totalPages]="5"
        [pageSize]="10"
        [totalElements]="totalRecords"
      />`,
    ),
  }),
};
