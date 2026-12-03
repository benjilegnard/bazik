# Angular composition patterns: content queries, templates and clean component APIs

This tutorial walks through the composition techniques used in the `bazik` design system. Every example comes from real code in this repository, so you can open the file, run the Storybook story and see it work.

The common goal behind all these patterns: **the consumer writes declarative markup, the library component does the orchestration.** No configuration objects, no `@Input() columns: ColumnConfig[]`, no string templates. The consumer declares *what* exists (panels, columns, cells, actions) and the container decides *where* and *when* to render it.

Target: Angular 21 (signal queries, `input()`, `model()`, native control flow).

## Table of contents

1. [The "dumb" child that exposes a public `TemplateRef`](#1-the-dumb-child-that-exposes-a-public-templateref)
2. [The smart parent that reads its children with `contentChildren()`](#2-the-smart-parent-that-reads-its-children-with-contentchildren)
3. [Template "def" directives: inject `TemplateRef` directly](#3-template-def-directives-inject-templateref-directly)
4. [Nested queries: a column made of cell slots](#4-nested-queries-a-column-made-of-cell-slots)
5. [Passing context to templates with `$implicit`](#5-passing-context-to-templates-with-implicit)
6. [A component reference as an input: `ToggledBy`](#6-a-component-reference-as-an-input-toggledby)
7. [Attribute selectors on native elements](#7-attribute-selectors-on-native-elements)
8. [Named slots with `ng-content select`, and slot forwarding](#8-named-slots-with-ng-content-select-and-slot-forwarding)
9. [Two-way state with `model()`](#9-two-way-state-with-model) (//TODO remove: should be in signals doc)
10. [Import bundles instead of NgModules](#10-import-bundles-instead-of-ngmodules)
11. [Choosing the right pattern](#11-choosing-the-right-pattern)

---

## 1. The "dumb" child that exposes a public `TemplateRef`

**File:** `libs/bazik/tabs/src/lib/tab-panel/tab-panel.ts`

```ts
@Component({
  selector: "bzk-tab-panel",
  template: `<ng-template #content><ng-content /></ng-template>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabPanel {
  public readonly label = input.required<string>();
  public readonly templateRef =
    viewChild.required<TemplateRef<unknown>>("content");
}
```

### What it does

`TabPanel` renders **nothing** by itself. Its template wraps the projected content in an `<ng-template>`, and an `<ng-template>` is never rendered until someone stamps it. The component then exposes this template as a **public signal** (`templateRef`).

So `TabPanel` is a pure *data holder*:

- `label`: metadata the parent needs (the text of the tab button),
- `templateRef`: the content, as a "renderable thing" the parent can place anywhere.

It has no state, no logic, no output. It does not know it lives inside tabs. That is what "dumb" means here.

### Why it is a good surface API

The consumer writes this:

```html
<bzk-tabs>
  <bzk-tab-panel label="Overview">Overview content</bzk-tab-panel>
  <bzk-tab-panel label="Locations">Locations content</bzk-tab-panel>
</bzk-tabs>
```

Compare with the classic "config" alternative:

```html
<!-- worse: content as data, templates passed by reference -->
<bzk-tabs [tabs]="[{ label: 'Overview', template: overviewTpl }, ...]" />
<ng-template #overviewTpl>Overview content</ng-template>
```

The composed version reads like HTML, keeps the label next to its content, and needs zero TypeScript in the consumer.

### Key details

- `viewChild.required(...)`: the `<ng-template>` is always in the view, so `required` is safe and the type is `Signal<TemplateRef<unknown>>`, not `Signal<TemplateRef | undefined>`.
- The member is `public readonly`: it is part of the component contract with its parent, but nobody should reassign it.

### Caveat: `<ng-content>` inside `<ng-template>`

Projected content is **owned by the consumer**, not by `TabPanel`. Angular creates it when the consumer template is created, even if it is never displayed. Consequences:

- All panels' content is instantiated up front (components inside inactive tabs are constructed). The template only controls whether the nodes are *attached* to the DOM.
- The content can be displayed in **one place at a time**. You cannot stamp it twice.
- Because the nodes are not destroyed when the tab switches, their state survives a tab change (useful for forms, sometimes surprising).

If you need truly lazy content, or content rendered several times (one per row), the consumer must write the `<ng-template>` itself. That is pattern 3.

---

## 2. The smart parent that reads its children with `contentChildren()`

**File:** `libs/bazik/tabs/src/lib/tabs/tabs.ts`

```ts
@Component({
  selector: "bzk-tabs",
  imports: [NgTemplateOutlet, TabButton],
  template: `
    <div role="tablist" class="tab-list">
      @for (panel of panels(); track panel; let i = $index) {
        <button
          #tabBtn
          bzk-tab-button
          role="tab"
          [id]="tabId(i)"
          [attr.aria-selected]="selectedIndex() === i"
          [attr.aria-controls]="panelId(i)"
          [attr.tabindex]="selectedIndex() === i ? 0 : -1"
          [class.active]="selectedIndex() === i"
          (click)="select(i)"
          (keydown)="onKeydown($event)"
        >
          {{ panel.label() }}
        </button>
      }
    </div>
    @if (selected(); as panel) {
      <div role="tabpanel" class="tab-panel" ...>
        <ng-container *ngTemplateOutlet="panel.templateRef()" />
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabs {
  protected readonly panels = contentChildren(TabPanel);
  protected readonly selectedIndex = signal(0);
  protected readonly selected = computed(
    () => this.panels()[this.selectedIndex()],
  );
  protected readonly tabRefs =
    viewChildren<ElementRef<HTMLButtonElement>>("tabBtn");
  // ...
}
```

### What it does

1. `contentChildren(TabPanel)` returns a `Signal<readonly TabPanel[]>` with every `<bzk-tab-panel>` the consumer projected. It updates when panels are added or removed (for example a panel inside an `@if`).
2. The parent loops over the panels to build the tab buttons. It reads `panel.label()` from each child.
3. `computed()` derives the selected panel. No manual sync, no `ngAfterContentInit`.
4. `*ngTemplateOutlet="panel.templateRef()"` stamps the selected panel's template inside the parent's own `role="tabpanel"` wrapper.

### Why it is a good surface API

The **parent owns all the behavior**: ARIA roles, ids, keyboard navigation, focus management, selection state. The children only declare data. You can not forget an `aria-controls` as a consumer, because you never write it.

### Key details

- `contentChildren` vs `viewChildren`: `contentChildren` finds elements the *consumer* placed between your tags. `viewChildren` finds elements in *your own* template. `Tabs` uses both: `contentChildren(TabPanel)` for the data, `viewChildren("tabBtn")` to move focus with the arrow keys.
- `protected` queries: the template can read them, but they are not part of the public TypeScript API. Keep queries `protected` unless another component must read them.
- `track panel`: panels are object instances, so tracking by identity is correct. Angular reuses the button when the panel list changes.
- Focus after a state change uses `queueMicrotask` so the DOM has updated before `focus()` is called.
- The ids come from a module-level counter (`let nextId = 0`), so two `<bzk-tabs>` on the same page never share ids.

### Injection context bonus

An embedded view created from a `TemplateRef` keeps the injector of the place where the template was **declared**, not where it is rendered. A component inside a tab panel resolves its dependencies from the consumer's tree, exactly as if it were rendered in place. You move DOM, not DI scope.

---

## 3. Template "def" directives: inject `TemplateRef` directly

**File:** `libs/bazik/table/src/lib/data/data-table/columns/cell-def.ts`

```ts
@Directive({ selector: "[bzkCellDef]" })
export class CellDef<T = unknown> {
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);
}

@Directive({ selector: "[bzkHeaderCellDef]" })
export class HeaderCellDef {
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}
```

**File:** `libs/bazik/table/src/lib/data/data-table/columns/row-def.ts`

```ts
@Directive({ selector: "[bzkRowDef]" })
export class RowDef<T = unknown> {
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);
}
```

### What it does

When a directive sits on an `<ng-template>`, it can `inject(TemplateRef)` and get that template. The directive then exposes it as a **public, readonly field**. This is the "dumb" pattern reduced to its minimum: a directive with no template, no input, no logic. It only *marks* a template and gives it a type.

The consumer writes:

```html
<ng-template bzkCellDef let-row>{{ row.name }}</ng-template>
```

### Difference with pattern 1

| | `TabPanel` (component + `viewChild`) | `CellDef` (directive + `inject`) |
|---|---|---|
| Who writes the `<ng-template>` | the library | the consumer |
| Content creation | eager (consumer owns projected nodes) | lazy (created only when stamped) |
| Can be rendered N times | no | yes (once per row) |
| Can receive a context (`let-row`) | no | yes |
| Consumer syntax | very light | needs `<ng-template>` |

Rule of thumb: use the **component** form when the content is displayed once and you want the lightest markup. Use the **directive** form when the content is repeated or needs data from the parent.

This is the same technique used by `@angular/cdk/table` (`cdkCellDef`, `matCellDef`).

---

## 4. Nested queries: a column made of cell slots

**File:** `libs/bazik/table/src/lib/data/data-table/columns/column-def.ts`

```ts
@Directive({ selector: "[bzkColumnDef]" })
export class ColumnDef {
  readonly name = input.required<string>({ alias: "bzkColumnDef" });
  readonly width = input<string>();
  readonly sortable = input<boolean>(false);

  readonly cell = contentChild.required(CellDef);
  readonly headerCell = contentChild.required(HeaderCellDef);
  readonly filterCell = contentChild(FilterCellDef);
  readonly footerCell = contentChild(FooterCellDef);
}
```

**File:** `libs/bazik/table/src/lib/data/data-table/data-table.ts`

```ts
export class DataTable<T extends { id: string | number }> {
  rows = input.required<T[]>();
  displayedColumns = input.required<string[]>();
  // ...
  readonly columnDefs = contentChildren(ColumnDef);
  readonly rowDef = contentChild(RowDef);
}
```

### What it does

Queries compose in **two levels**:

1. `DataTable` queries every `ColumnDef` (`contentChildren`) and the optional `RowDef` (`contentChild`).
2. Each `ColumnDef` queries its own cell templates (`contentChild`).

The consumer markup mirrors this tree:

```html
<bzk-data-table [rows]="rows" [displayedColumns]="['name', 'status']">
  <ng-container bzkColumnDef="name" width="200px" sortable>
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

  <ng-template bzkRowDef let-row>
    <bzk-table-actions>
      <button bzk-table-action-button icon="edit" label="Edit" (click)="edit(row)"></button>
    </bzk-table-actions>
  </ng-template>
</bzk-data-table>
```

### `required` vs optional queries express the contract

- `contentChild.required(CellDef)`: a column **must** have a body cell and a header cell. Angular throws a clear error if one is missing.
- `contentChild(FilterCellDef)`: optional, the signal is `undefined` when absent.

The type system and the runtime now document the API: no separate "mandatory slots" doc needed.

### Optional slots drive features

The table does not need a `showFilterRow` input. It **derives** it from the content:

```ts
protected readonly hasAnyFilterCell = computed(() =>
  this.orderedColumns().some((c) => !!c.filterCell()),
);

protected readonly hasAnyFooterCell = computed(() =>
  this.orderedColumns().some((c) => !!c.footerCell()),
);
```

```html
@if (withFilter() && hasAnyFilterCell()) {
  <tr class="filter-row">...</tr>
}
@if (hasAnyFooterCell()) {
  <tfoot>...</tfoot>
}
```

The same idea applies to the actions column: it renders the row template only if a consumer projected `bzkRowDef`:

```html
@if (rowDef(); as rd) {
  <ng-container *ngTemplateOutlet="rd.template; context: { $implicit: row }" />
}
```

Declare a footer cell, get a footer. Remove it, the footer is gone. Fewer inputs, fewer invalid states.

### Declaration order vs display order

Columns are **declared** in any order, and **displayed** in the order of the `displayedColumns` input. The table builds a lookup map, then reorders:

```ts
private readonly columnDefMap = computed(() => {
  const map = new Map<string, ColumnDef>();
  for (const def of this.columnDefs()) {
    const name = def.name();
    if (ngDevMode !== undefined && ngDevMode && map.has(name)) {
      console.warn(`[bzk-data-table] duplicate bzkColumnDef "${name}"; last one wins.`);
    }
    map.set(name, def);
  }
  return map;
});

protected readonly orderedColumns = computed(() => {
  const map = this.columnDefMap();
  const out: ColumnDef[] = [];
  for (const name of this.displayedColumns()) {
    const def = map.get(name);
    if (def) {
      out.push(def);
    } else if (ngDevMode !== undefined && ngDevMode) {
      console.warn(`[bzk-data-table] displayedColumns references "${name}" but no <ng-container bzkColumnDef="${name}"> was projected.`);
    }
  }
  return out;
});
```

Takeaways:

- Templates are defined once, and a simple `string[]` controls visibility and order (easy to persist as a user preference).
- **Dev-mode warnings** (`ngDevMode`) guide the consumer on misuse, and are tree-shaken from production builds.
- The input alias (`alias: "bzkColumnDef"`) lets the selector also carry the value: `bzkColumnDef="name"` instead of `bzkColumnDef [name]="'name'"`.

---

## 5. Passing context to templates with `$implicit`

The table stamps the same cell template once per row and gives it the row:

```html
@for (row of rows(); track trackByFn(row)) {
  <tr [class.selected]="isSelected(row)">
    @for (col of orderedColumns(); track col.name()) {
      <td>
        <ng-container
          *ngTemplateOutlet="col.cell().template; context: { $implicit: row }"
        />
      </td>
    }
  </tr>
}
```

On the consumer side, `let-row` binds the `$implicit` value:

```html
<ng-template bzkCellDef let-row>{{ row.name }}</ng-template>
```

You can expose more named values in the context, for example `{ $implicit: row, index: i }`, read with `let-row let-i="index"`.

### Going further: typed `let-row`

`CellDef<T>` declares its context type, but with `strictTemplates` Angular does not infer `T` from the template alone, so `row` is loosely typed. To get full type checking, add a static context guard and a typed input that infers `T`:

```ts
@Directive({ selector: "[bzkCellDef]" })
export class CellDef<T> {
  /** only used for type inference: <ng-template bzkCellDef [bzkCellDefOf]="rows" let-row> */
  readonly bzkCellDefOf = input<T[]>();
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    _dir: CellDef<T>,
    ctx: unknown,
  ): ctx is { $implicit: T } {
    return true;
  }
}
```

This is not in the codebase today; consider it an exercise.

---

## 6. A component reference as an input: `ToggledBy`

**Files:** `libs/bazik/atoms/src/lib/toggler-button/toggler-button.ts`, `libs/bazik/atoms/src/lib/toggled-by/toggled-by.ts`

```ts
@Component({
  selector: "bzk-toggler-button, [bzk-toggler-button]",
  template: `<ng-content></ng-content>`,
  host: { "[class.active]": "active()" },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TogglerButton {
  public active = model<boolean>(false);
}
```

```ts
@Directive({ selector: "[bzkToggledBy]" })
export class ToggledBy {
  readonly bzkToggledBy = input.required<TogglerButton>();

  private readonly templateRef = inject(TemplateRef);
  private readonly viewContainerRef = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      if (this.bzkToggledBy().active()) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear();
      }
    });
  }
}
```

Usage:

```html
<button bzk-toggler-button #toggle>Toggle</button>
<ng-template [bzkToggledBy]="toggle">
  <div class="content">Toggled content</div>
</ng-template>
```

### What it does

- `#toggle` on a component host gives the **component instance**, not the DOM element.
- That instance is passed as an input to a custom **structural directive**.
- The directive reads the button's `active` signal inside an `effect()`, and creates or clears the embedded view.

### Why it is a good surface API

- The two pieces are **siblings**, not parent and child. The toggled content can live anywhere in the same template (a popover after the button, a panel far below).
- There is no shared service, no event wiring, no `[open]="isOpen" (toggle)="isOpen = !isOpen"` in the consumer.
- The link is explicit and type-checked: `input.required<TogglerButton>()` rejects anything else.

This is a lightweight version of what CDK does with `cdkMenuTriggerFor` or `matTooltip`: reference a component instance through a template variable.

---

## 7. Attribute selectors on native elements

Many bazik components use an **attribute selector on a native element**:

```ts
selector: "bzk-tab-button, button[bzk-tab-button], a[bzk-tab-button]"
selector: "bzk-simple-table,table[bzk-simple-table]"
selector: "bzk-table-header,thead[bzk-table-header]"
selector: "bzk-table-action-button, a[bzk-table-action-button], button[bzk-table-action-button]"
```

```html
<table bzk-simple-table>
  <thead bzk-table-header [withStickyHeader]="true">...</thead>
</table>

<button bzk-table-action-button icon="edit" label="Edit" (click)="edit(row)"></button>
```

### Why

- **Native semantics are kept.** A `<button>` stays a real button: keyboard, focus, `disabled`, `type`, form behavior, screen readers. A `<table>` stays a table, so `thead > tr > th` is valid HTML. A custom element `<bzk-button>` wrapping an inner `<button>` would force you to re-forward every attribute (`disabled`, `aria-*`, `type`, ...).
- The consumer keeps **full control** of native attributes and events: `(click)`, `routerLink`, `[disabled]` work with no extra input.
- The component is mostly **styling plus a few host bindings**:

```ts
host: {
  "[class.sticky-header]": "withStickyHeader()",
}
host: {
  "[attr.aria-label]": "label()",
}
```

Combine this with pattern 2: `Tabs` renders `<button bzk-tab-button role="tab" ...>` internally, so the dumb `TabButton` provides the look and `Tabs` adds the ARIA behavior.

---

## 8. Named slots with `ng-content select`, and slot forwarding

### Named slots

**File:** `libs/bazik/shell/src/lib/side-panel/side-panel.ts`

```html
<div class="side-panel-header">
  <ng-content select="[bzk-side-panel-header]" />
  <button class="close-button" ...>...</button>
</div>
<div class="side-panel-body">
  <ng-content />
</div>
```

Consumer:

```html
<bzk-side-panel [(opened)]="open">
  <h2 bzk-side-panel-header>Details</h2>
  <p>Body content</p>
</bzk-side-panel>
```

An attribute marks which slot an element goes to. No extra wrapper component is needed for the header.

**Hide an empty slot with CSS only.** The side panel hides its header row when nothing was projected into it:

```css
.side-panel-header {
  display: none;
}
.side-panel-header:has([bzk-side-panel-header]) {
  display: flex;
}
```

No query, no signal, no change detection: the browser does it.

**Caveat:** `select` only matches **top-level** projected nodes. If the consumer wraps `<h2 bzk-side-panel-header>` in a `<div>`, it falls into the default slot. Document it (the code does, in the JSDoc).

### Filtering allowed children

**File:** `libs/bazik/table/src/lib/simple/table-actions/table-actions.ts`

```ts
@Component({
  selector: "bzk-table-actions",
  template: `<ng-content
    select="button[bzk-table-action-button], a[bzk-table-action-button], bzk-table-action-button"
  ></ng-content>`,
})
export class TableActions {
  buttons = contentChildren(TableActionButton);
}
```

There is **no default `<ng-content />`**, so anything that is not an action button is dropped. The component enforces its own content model, like `<ul>` only accepts `<li>`. It also exposes the buttons through `contentChildren` in case a parent needs them (count, overflow menu, ...).

### Slot forwarding (re-projection)

**File:** `libs/bazik/shell/src/lib/page/page.ts`

`Page` is a convenience wrapper around `PageHeader` + `PageContent`. It must pass the consumer's actions into the `[bzk-header-actions]` slot of `PageHeader`:

```html
<bzk-page-header [withBackArrow]="backArrow()">
  <h1>{{ title() }}</h1>
  <ng-content select="[bzk-page-breadcrumbs]"></ng-content>
  <ng-container bzk-header-actions>
    <ng-content select="[bzk-page-actions]"></ng-content>
  </ng-container>
</bzk-page-header>
<bzk-page-content>
  <ng-content></ng-content>
</bzk-page-content>
```

The trick: an `<ng-container bzk-header-actions>` carries the attribute that `PageHeader` selects on, and inside it a second `<ng-content>` pulls the consumer's `[bzk-page-actions]` content. `<ng-container>` adds no DOM element, so the final markup is clean.

Consumer:

```html
<bzk-page title="Sites">
  <bzk-breadcrumbs bzk-page-breadcrumbs />
  <button bzk-page-actions>Create</button>
  <p>Page body</p>
</bzk-page>
```

This gives two levels of API: the **high-level** `<bzk-page>` for 90% of pages, and the **low-level** `<bzk-page-header>` / `<bzk-page-content>` when you need more control. The data table follows the same idea: `<bzk-data-table>` is built from the public `bzk-simple-table`, `bzk-table-header` and `bzk-table-footer` primitives, which consumers can also use directly.

---

## 9. Two-way state with `model()`

Several components expose their state with `model()` instead of an `input()` + `output()` pair:

```ts
// TogglerButton
public active = model<boolean>(false);

// SidePanel
opened = model<boolean>(false);
dismissed = output<void>();

// DataTable
sort = model<Sort[]>([]);
loading = model<boolean>(false);
```

```html
<bzk-side-panel [(opened)]="isOpen" (dismissed)="onClose()" />
<bzk-data-table [(sort)]="sort" ... />
```

### Why

- The component can **change its own state** (`this.opened.set(false)` on backdrop click) and the parent stays in sync with `[( )]`.
- The parent can **ignore** the binding and the component still works (uncontrolled mode), or **drive** it (controlled mode). One API covers both.
- Other code can read the state as a signal. `ToggledBy` (pattern 6) depends on exactly this: it reads `toggler.active()` reactively.
- Use a separate `output()` for **events** that are not state (`dismissed`: "the user closed it", different from "`opened` became false").

---

## 10. Import bundles instead of NgModules

**File:** `libs/bazik/table/src/lib/data/data-table/data-table.module.ts`

```ts
export const DataTableModule = [
  DataTable,
  TablePagination,
  TableSortButton,
  ColumnDef,
  CellDef,
  HeaderCellDef,
  FilterCellDef,
  FooterCellDef,
  RowDef,
  TableActions,
  TableActionButton,
] as const;
```

```ts
@Component({
  imports: [DataTableModule],
  template: `<bzk-data-table ...></bzk-data-table>`,
})
export class MyTable {}
```

Composition APIs produce **many small pieces** (one directive per slot). Asking consumers to import nine directives is a bad experience. Angular flattens arrays in `imports`, so a plain `readonly` array gives the convenience of an NgModule, keeps everything standalone, and stays tree-shakable. `as const` keeps the exact tuple type, which the compiler needs to resolve each entry.

---

## 11. Choosing the right pattern

| You need... | Use | Example in bazik |
|---|---|---|
| The parent renders the child's content somewhere else, once | Component with `<ng-template><ng-content/></ng-template>` + public `viewChild` `TemplateRef` | `TabPanel` |
| Content rendered N times, lazily, or with data from the parent | Directive on `<ng-template>` that `inject(TemplateRef)` | `CellDef`, `RowDef` |
| The parent reads metadata from its children | `contentChildren()` / `contentChild()` | `Tabs`, `DataTable` |
| A child that groups several slots | Directive with its own `contentChild()` queries | `ColumnDef` |
| A mandatory slot | `contentChild.required()` | `cell`, `headerCell` |
| A feature that exists only if a slot is filled | `computed()` over an optional query | filter row, footer row, actions column |
| Two siblings linked together | Template variable passed to a directive input | `ToggledBy` |
| Keep native element semantics | Attribute selector `button[bzk-x]` + `host` bindings | `TabButton`, `SimpleTable` |
| Static layout areas | `<ng-content select="[attr]">` | `SidePanel`, `PageHeader` |
| Restrict accepted children | `<ng-content select>` with no default slot | `TableActions` |
| A shortcut component over primitives | Slot forwarding with `<ng-container attr><ng-content select/></ng-container>` | `Page` |
| State the component and the parent both change | `model()` | `opened`, `active`, `sort` |

### Checklist for a clean composition API

- The **children are dumb**: inputs and public readonly template/metadata, no behavior.
- The **parent is smart**: state, ARIA, keyboard, layout, all derived with `computed()`.
- Queries are **`protected`** unless another component must read them; exposed templates are **`public readonly`**.
- Use **`required`** queries and inputs to encode the contract in types.
- Prefer **deriving** features from content over adding boolean inputs.
- Add **`ngDevMode` warnings** for misuse that types can not catch.
- Ship an **import bundle** when the API has many pieces.
- Keep a **low-level layer** public, so consumers are never stuck with the high-level shortcut.
