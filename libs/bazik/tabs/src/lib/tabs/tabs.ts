import { NgTemplateOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  contentChildren,
  signal,
  viewChildren,
} from "@angular/core";
import { TabButton } from "../tab-button/tab-button";
import { TabPanel } from "../tab-panel/tab-panel";

let nextId = 0;

/**
 * Accessible tabs container. Renders one `bzk-tab-button` per projected
 * `<bzk-tab-panel>` and shows the active panel via `*ngTemplateOutlet`.
 *
 * Implements the WAI-ARIA Tabs pattern:
 * https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
 *
 * Selection follows focus: arrow keys move between tabs and activate them
 * immediately, with `Home` / `End` jumping to the first / last tab.
 */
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
      <div
        role="tabpanel"
        class="tab-panel"
        [id]="panelId(selectedIndex())"
        [attr.aria-labelledby]="tabId(selectedIndex())"
        tabindex="0"
      >
        <ng-container *ngTemplateOutlet="panel.templateRef()" />
      </div>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
    }
    .tab-list {
      display: flex;
      flex-direction: row;
    }
    .tab-panel {
      padding: var(--bzk-size-spacing-150) 0;
    }
    .tab-panel:focus {
      outline: 2px solid var(--bzk-color-border-selected);
      outline-offset: 2px;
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

  private readonly idPrefix = `bzk-tabs-${++nextId}`;

  protected tabId(i: number): string {
    return `${this.idPrefix}-tab-${i}`;
  }

  protected panelId(i: number): string {
    return `${this.idPrefix}-panel-${i}`;
  }

  protected select(index: number): void {
    this.selectedIndex.set(index);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const total = this.panels().length;
    if (total === 0) {
      return;
    }
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (this.selectedIndex() + 1) % total;
        break;
      case "ArrowLeft":
        next = (this.selectedIndex() - 1 + total) % total;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = total - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.selectedIndex.set(next);
    queueMicrotask(() => this.tabRefs()[next]?.nativeElement?.focus());
  }
}
