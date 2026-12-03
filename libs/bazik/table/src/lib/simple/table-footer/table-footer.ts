import { ChangeDetectionStrategy, Component } from "@angular/core";

/**
 * Style-only host for the row that sits below the table. Lays out three
 * slot regions (`.footer-left`, `.footer-center`, `.footer-right`) on a
 * three-column grid, and ships the loading-spinner animation used by the
 * default `bzk-data-table`.
 */
@Component({
  selector: "bzk-table-footer,footer[bzk-table-footer]",
  template: `<ng-content></ng-content>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      padding: 8px 16px;
      font-size: 14px;
      line-height: 20px;
      color: var(--bzk-color-foreground-primary);
      white-space: nowrap;
      grid-gap: var(--bzk-size-spacing-100);
      background: var(--bzk-color-background-field);
      min-height: 32px;
      /* Separator from the table above — simple-table drops its last
         tbody row's border-bottom, so this is the single visible line
         between the body and the footer. */
      border-top: 1px solid var(--bzk-color-border-subtle);
      /* Owns the bottom corner rounding of the card — simple-table
         provides only the top corners. */
      border-bottom-left-radius: var(--bzk-size-spacing-100);
      border-bottom-right-radius: var(--bzk-size-spacing-100);
    }

    :host ::ng-deep {
      .footer-left {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        min-height: 20px;
      }

      .footer-center {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 20px;
      }

      .footer-right {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 16px;
        min-height: 20px;
      }

      .footer-loading {
        display: flex;
        align-items: center;
        gap: var(--bzk-size-spacing-100);
        color: rgba(0, 0, 0, 0.55);
      }

      .footer-selection {
        color: rgba(0, 0, 0, 0.55);
      }

      .footer-record-count {
        color: rgba(0, 0, 0, 0.55);
      }

      /* ── Spinner ── */
      .spinner {
        --icon-size: 20px;
        animation: spin 1s linear infinite;
      }
    }

    @keyframes spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableFooter {}
