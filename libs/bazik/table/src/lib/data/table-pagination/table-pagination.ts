import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";
import { Icon } from "bazik/icons";
import { providers } from "../../../providers";

@Component({
  selector: "bzk-table-pagination",
  imports: [Icon, TranslocoPipe],
  providers,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pagination">
      <div class="pagination-controls">
        <span class="page-size-selector">
          <label for="pageSize">{{
            "bzkTable.pagination.rowsPerPage" | transloco
          }}</label>
          <select
            id="pageSize"
            [value]="pageSize()"
            (change)="onPageSizeChange($event)"
          >
            @for (option of pageSizeOptions(); track option) {
              <option [value]="option" [selected]="option === pageSize()">
                {{ option }}
              </option>
            }
          </select>
        </span>

        <span class="page-nav">
          <button
            class="nav-button"
            type="button"
            [disabled]="!hasPrevious()"
            (click)="pageChange.emit(0)"
            [attr.aria-label]="'bzkTable.pagination.firstPage' | transloco"
          >
            <bzk-icon name="first_page" />
          </button>
          <button
            class="nav-button"
            type="button"
            [disabled]="!hasPrevious()"
            (click)="pageChange.emit(currentPage() - 1)"
            [attr.aria-label]="'bzkTable.pagination.previousPage' | transloco"
          >
            <bzk-icon name="chevron_left" />
          </button>

          <span class="page-indicator">{{
            "bzkTable.pagination.page"
              | transloco: { current: currentPage() + 1, total: totalPages() }
          }}</span>

          <button
            class="nav-button"
            type="button"
            [disabled]="!hasNext()"
            (click)="pageChange.emit(currentPage() + 1)"
            [attr.aria-label]="'bzkTable.pagination.nextPage' | transloco"
          >
            <bzk-icon name="chevron_right" />
          </button>
          <button
            class="nav-button"
            type="button"
            [disabled]="!hasNext()"
            (click)="pageChange.emit(totalPages() - 1)"
            [attr.aria-label]="'bzkTable.pagination.lastPage' | transloco"
          >
            <bzk-icon name="last_page" />
          </button>
        </span>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .pagination {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
    }

    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .page-size-selector {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--bzk-color-foreground-primary);
    }

    .page-size-selector select {
      padding: 4px 8px;
      border: 1px solid var(--bzk-color-border-subtle);
      border-radius: 4px;
      background: #fff;
      font: var(--bzk-font-body-2);
      color: var(--bzk-color-foreground-primary);
      cursor: pointer;
    }

    .page-nav {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .page-indicator {
      font-size: 14px;
      padding: 0 8px;
      white-space: nowrap;
      color: var(--bzk-color-foreground-primary);
    }

    .nav-button {
      box-sizing: border-box;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      padding: 0;
      border: none;
      border-radius: var(--bzk-size-radius-rounded);
      background: transparent;
      cursor: pointer;
      color: var(--bzk-color-foreground-primary);
      transition:
        background 0.15s ease,
        opacity 0.15s ease;
      --icon-size: 20px;
    }

    .nav-button:hover:not(:disabled) {
      background: rgba(0, 0, 0, 0.06);
    }

    .nav-button:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  `,
})
export class TablePagination {
  currentPage = input.required<number>();
  totalPages = input.required<number>();
  pageSize = input(20);
  totalElements = input(0);
  pageSizeOptions = input([10, 20, 50, 100]);
  pageChange = output<number>();
  pageSizeChange = output<number>();

  hasNext = computed(() => this.currentPage() < this.totalPages() - 1);
  hasPrevious = computed(() => this.currentPage() > 0);

  onPageSizeChange(event: Event) {
    const value = Number((event.target as HTMLSelectElement).value);
    this.pageSizeChange.emit(value);
  }
}
