import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  effect,
  inject,
  model,
  output,
} from "@angular/core";
import { Icon } from "bazik/icons";

/**
 * Slide-in panel anchored to the trailing edge of its positioned container.
 *
 * Toggle visibility through the two-way bindable `opened` model. Clicking the
 * backdrop or the close button dismisses the panel and emits `dismissed`. Mark an
 * element with the `bzk-side-panel-header` attribute to project it as the
 * title (the header row only renders when such a title is present); the panel
 * body is the default projected content.
 *
 * NOTE: the `bzk-side-panel-header` element must be a direct child of
 * `<bzk-side-panel>`. Content projection only matches top-level nodes, so
 * wrapping it in a container leaves the title in the body and hides the header.
 */
@Component({
  selector: "bzk-side-panel",
  imports: [Icon],
  template: `
    @if (opened()) {
      <button
        class="backdrop"
        type="button"
        aria-label="Close panel"
        animate.leave="backdrop-leaving"
        (click)="dismiss()"
      ></button>
      <div class="side-panel-container" animate.leave="side-panel-leaving">
        <div class="side-panel-header">
          <ng-content select="[bzk-side-panel-header]" />
          <button
            class="close-button"
            type="button"
            aria-label="Close"
            (click)="dismiss()"
          >
            <bzk-icon name="close" size="lg" />
          </button>
        </div>
        <div class="side-panel-body">
          <ng-content />
        </div>
      </div>
    }
  `,
  styles: `
    .backdrop {
      appearance: none;
      border: none;
      padding: 0;
      cursor: pointer;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.5);
      opacity: 1;
      z-index: 100000;
      transition: opacity 0.25s ease-in;
      @starting-style {
        opacity: 0;
      }
    }
    .backdrop.backdrop-leaving {
      opacity: 0;
    }
    .side-panel-body {
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: var(--bzk-size-spacing-200);
      /* keep the content width, but push the scrollbar half a spacing-300
         toward the panel edge (negative margin extends the scroll box right;
         the matching padding restores the content's right inset). */
      margin-right: calc(var(--bzk-size-spacing-300) / -2);
      padding-right: calc(var(--bzk-size-spacing-300) / 2);
    }
    .side-panel-container {
      display: flex;
      flex-direction: column;
      gap: var(--bzk-size-spacing-300);
      position: fixed;
      z-index: 110000;
      right: 0;
      top: 0;
      bottom: 0;
      width: 80vw;
      padding: var(--bzk-size-spacing-300);
      background-color: var(--bzk-color-background-field);
      transition: right 0.3s ease-in;
      @starting-style {
        right: -100%;
      }
    }
    @media (min-width: 1280px) {
      .side-panel-container {
        width: 50vw;
      }
    }
    .side-panel-container.side-panel-leaving {
      right: -100%;
    }
    .side-panel-header {
      display: none;
    }
    .side-panel-header:has([bzk-side-panel-header]) {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--bzk-size-spacing-200);
      padding-bottom: var(--bzk-size-spacing-200);
      border-bottom: 1px solid var(--bzk-color-border-subtle);
    }
    .side-panel-header ::ng-deep [bzk-side-panel-header] {
      margin: 0;
      color: var(--bzk-color-foreground-primary);
      font-family: var(--bzk-font-family-sans);
      font-size: var(--font-size-24, 24px);
      font-weight: var(--font-weight-600, 600);
      line-height: 32px;
    }
    .close-button {
      all: unset;
      cursor: pointer;
      display: flex;
      align-items: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidePanel {
  private readonly document = inject(DOCUMENT);

  /** whether the panel is visible (two-way bindable) */
  opened = model<boolean>(false);

  /** emitted when the panel is dismissed via the backdrop or close button */
  dismissed = output<void>();

  constructor() {
    const overflowValue = this.document.body.style.overflow;
    effect(() => {
      if (this.opened()) {
        this.document.body.style.overflow = "hidden";
      } else {
        this.document.body.style.overflow = overflowValue;
      }
    });
  }

  dismiss() {
    this.opened.set(false);
    this.dismissed.emit();
  }
}
