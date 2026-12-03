import {
  moduleMetadata,
  type Meta,
  type StoryObj,
} from "@storybook/angular-vite";
import { expect } from "storybook/test";
import { Checkbox } from "../../checkbox/checkbox";
import { Icon } from "bazik/icons";
import { Input } from "../../input/input";
import { TableActionButton } from "../table-action-button/table-action-button";
import { TableActions } from "../table-actions/table-actions";
import { TableFooter } from "../table-footer/table-footer";
import { TableHeader } from "../table-header/table-header";
import { SimpleTable } from "./simple-table";

const meta: Meta<SimpleTable> = {
  component: SimpleTable,
  title: "Table/SimpleTable",
  decorators: [
    moduleMetadata({
      imports: [
        SimpleTable,
        TableHeader,
        TableFooter,
        TableActions,
        TableActionButton,
        Checkbox,
        Icon,
        Input,
      ],
    }),
  ],
};
export default meta;

type Story = StoryObj<SimpleTable>;

/**
 * The minimum fully-styled table: `bzk-simple-table` on the `<table>`,
 * `bzk-table-header` on the `<thead>`. You get the table reset, sticky
 * header, default `<th>` / `<td>` widths, body-cell padding and the column-label
 * chrome — all from CSS, no Angular logic.
 */
export const Basic: Story = {
  render: () => ({
    template: `
      <table bzk-simple-table>
        <thead bzk-table-header>
          <tr class="header-row">
            <th>Name</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Alpha</td>
            <td>10</td>
          </tr>
          <tr>
            <td>Beta</td>
            <td>20</td>
          </tr>
          <tr>
            <td>Gamma</td>
            <td>30</td>
          </tr>
        </tbody>
      </table>
    `,
  }),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Alpha")).toBeTruthy();
  },
};

/**
 * A second `<tr class="filter-row">` below the labels gives you a row of
 * per-column inputs — styled by `bzk-table-header`.
 */
export const WithFilterRow: Story = {
  render: () => ({
    template: `
      <table bzk-simple-table>
        <thead bzk-table-header>
          <tr class="header-row">
            <th>Name</th>
            <th>Value</th>
          </tr>
          <tr class="filter-row">
            <th>
              <input bzk-input type="text" placeholder="Search" />
            </th>
            <th>
              <input bzk-input type="text" placeholder="Search" />
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Alpha</td>
            <td>10</td>
          </tr>
        </tbody>
      </table>
    `,
  }),
};

/**
 * Wrap the table in a scrolling container and add `sticky-left` /
 * `sticky-right` classes on the columns you want pinned. The header stays
 * sticky out of the box; the bordered look comes from `bzk-simple-table`
 * itself, so the scroll wrapper only needs to constrain the viewport.
 */
export const StickyColumns: Story = {
  render: () => ({
    template: `
      <div style="max-width: 480px; max-height: 240px; overflow: auto;border: 1px solid var(--bzk-color-border-subtle);border-radius: var(--bzk-size-radius-100);" class="table-wrapper">
        <table bzk-simple-table>
          <thead bzk-table-header [withStickyHeader]="true">
            <tr class="header-row">
              <th class="col-checkbox sticky-left">
                <bzk-checkbox state="unchecked" />
              </th>
              <th>Name</th>
              <th style="min-width: 240px">Description</th>
              <th style="min-width: 240px">Notes</th>
              <th class="col-actions sticky-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track row.id) {
              <tr>
                <td class="col-checkbox sticky-left">
                  <bzk-checkbox state="unchecked" />
                </td>
                <td>{{ row.name }}</td>
                <td>{{ row.description }}</td>
                <td>{{ row.notes }}</td>
                <td class="col-actions sticky-right" style="padding: 0 16px;">
                  —
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    `,
    props: {
      rows: [
        {
          id: 1,
          name: "Alpha",
          description: "First record",
          notes: "Created last week",
        },
        {
          id: 2,
          name: "Beta",
          description: "Second record",
          notes: "Updated yesterday",
        },
        {
          id: 3,
          name: "Gamma",
          description: "Third record",
          notes: "Pending review",
        },
        {
          id: 4,
          name: "Delta",
          description: "Fourth record",
          notes: "Archived",
        },
        {
          id: 5,
          name: "Epsilon",
          description: "Fifth record",
          notes: "Active",
        },
      ],
    },
  }),
};

/**
 * Add a `<tfoot>` for a totals / summary row. `bzk-simple-table` paints
 * the footer cells with the same grey-subtle background as the header
 * and bolds them — write text directly inside the `<td>`.
 */
export const WithFooterRow: Story = {
  render: () => ({
    template: `
      <table bzk-simple-table>
        <thead bzk-table-header>
          <tr class="header-row">
            <th>Item</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Alpha</td>
            <td>10</td>
          </tr>
          <tr>
            <td>Beta</td>
            <td>20</td>
          </tr>
          <tr>
            <td>Gamma</td>
            <td>30</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td>60</td>
          </tr>
        </tfoot>
      </table>
    `,
  }),
};

/**
 * `bottomCorners` rounds the two bottom cells of the last `<tbody>` row to
 * match the host's rounded border. Turn it on for footer-less tables: with
 * no `<tfoot>` to own the bottom edge, the square last-row cells would
 * otherwise poke past the table's rounded corners. Leave it `false` (the
 * default) whenever a `<tfoot>` or `<footer bzk-table-footer>` follows, since
 * that element owns the bottom corners instead.
 *
 * Toggle the `bottomCorners` control to compare.
 */
export const BottomCorners: Story = {
  argTypes: {
    bottomCorners: { control: "boolean" },
  },
  args: {
    bottomCorners: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <table bzk-simple-table [bottomCorners]="bottomCorners">
        <thead bzk-table-header>
          <tr class="header-row">
            <th>Name</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Alpha</td>
            <td>10</td>
          </tr>
          <tr>
            <td>Beta</td>
            <td>20</td>
          </tr>
          <tr>
            <td>Gamma</td>
            <td>30</td>
          </tr>
        </tbody>
      </table>
    `,
  }),
};

/**
 * `<bzk-table-actions>` accepts both `<button bzk-table-action-button>`
 * and `<a bzk-table-action-button>` as children. The vertical separator
 * between them is rendered automatically; pass `icon` (one of
 * `visibility` / `edit` / `delete`) and `label` (used as `aria-label`).
 *
 * Toggle the `disabled` and `loading` controls to see the native
 * `:host(:disabled)` muted state and the spinner that `loading` swaps
 * in for the icon.
 */
export const ActionButtons: StoryObj<{ disabled: boolean; loading: boolean }> =
  {
    argTypes: {
      disabled: { control: "boolean" },
      loading: { control: "boolean" },
    },
    args: {
      disabled: false,
      loading: false,
    },
    render: (args) => ({
      props: args,
      template: `
      <div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start;">
        <bzk-table-actions>
          <button
            bzk-table-action-button
            type="button"
            icon="visibility"
            label="View"
            [disabled]="disabled"
            [loading]="loading"
          ></button>
          <button
            bzk-table-action-button
            type="button"
            icon="edit"
            label="Edit"
            [disabled]="disabled"
            [loading]="loading"
          ></button>
          <button
            bzk-table-action-button
            type="button"
            icon="delete"
            label="Delete"
            [disabled]="disabled"
            [loading]="loading"
          ></button>
        </bzk-table-actions>
        <bzk-table-actions>
          <a
            bzk-table-action-button
            href="#row-view"
            icon="visibility"
            label="View row"
            [loading]="loading"
          ></a>
          <a
            bzk-table-action-button
            href="#row-edit"
            icon="edit"
            label="Edit row"
            [loading]="loading"
          ></a>
        </bzk-table-actions>
      </div>
    `,
    }),
  };

/**
 * Add `class="selected"` to a `<tr>` to show the selected background; hover
 * over any row to see the hover state. Both come from `bzk-simple-table`.
 */
export const SelectedAndHover: Story = {
  render: () => ({
    template: `
      <table bzk-simple-table>
        <thead bzk-table-header>
          <tr class="header-row">
            <th>Name</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Alpha</td>
            <td>10</td>
          </tr>
          <tr class="selected">
            <td>Beta (selected)</td>
            <td>20</td>
          </tr>
          <tr>
            <td>Gamma</td>
            <td>30</td>
          </tr>
        </tbody>
      </table>
    `,
  }),
};

/**
 * A full composition: scroll wrapper + sticky checkbox column + filter row
 * + a styled `<footer bzk-table-footer>` with three slot regions. This is
 * the visual the high-level `<bzk-data-table>` rebuilds for you — but you can
 * assemble it yourself from primitives whenever you need bespoke layout.
 *
 * The outer `class="table-wrapper"` is the signal that suppresses the
 * default border on `bzk-simple-table` (via `:host-context`), so the
 * card-style border + radius live on the outer wrapper instead of the
 * table itself.
 */
export const FullExample: Story = {
  render: () => ({
    template: `
      <div class="table-wrapper" style="display: flex; flex-direction: column; min-height: 0; border: 1px solid var(--bzk-color-border-subtle); border-radius: var(--bzk-size-radius-100); overflow: hidden;">
        <div style="overflow: auto; flex: 1;">
          <table bzk-simple-table>
            <thead bzk-table-header [withStickyHeader]="true">
              <tr class="header-row">
                <th class="col-checkbox sticky-left">
                  <bzk-checkbox state="unchecked" />
                </th>
                <th>Name</th>
                <th>Value</th>
              </tr>
              <tr class="filter-row">
                <th class="col-checkbox sticky-left"></th>
                <th>
                  <input bzk-input type="text" placeholder="Search" />
                </th>
                <th>
                  <input bzk-input type="text" placeholder="Search" />
                </th>
              </tr>
            </thead>
            <tbody>
              @for (row of rows; track row.id) {
                <tr [class.selected]="row.id === 2">
                  <td class="col-checkbox sticky-left">
                    <bzk-checkbox [state]="row.id === 2 ? 'checked' : 'unchecked'" />
                  </td>
                  <td>{{ row.name }}</td>
                  <td>{{ row.value }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <footer bzk-table-footer>
          <div class="footer-left">
            <span class="footer-loading">
              <bzk-icon class="spinner" name="progress_activity" />
              Loading...
            </span>
          </div>
          <div class="footer-center">Custom pagination slot</div>
          <div class="footer-right">
            <span class="footer-selection">1 record selected</span>
            <span class="footer-record-count">Showing 3 of 3 records</span>
          </div>
        </footer>
      </div>
    `,
    props: {
      rows: [
        { id: 1, name: "Alpha", value: 10 },
        { id: 2, name: "Beta", value: 20 },
        { id: 3, name: "Gamma", value: 30 },
      ],
    },
  }),
};
