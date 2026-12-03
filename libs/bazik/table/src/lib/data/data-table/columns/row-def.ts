import { Directive, TemplateRef, inject } from "@angular/core";

/**
 * Template stamped per body row inside the right-sticky actions cell of
 * `<bzk-data-table>`. The row is exposed as `$implicit`. The actions column
 * is only rendered when a consumer projects this directive:
 *
 * ```html
 * <ng-template bzkRowDef let-row>
 *   <bzk-table-actions>
 *     <button bzk-table-action-button icon="visibility" label="View" (click)="view(row)"></button>
 *     <button bzk-table-action-button icon="edit" label="Edit" (click)="edit(row)"></button>
 *   </bzk-table-actions>
 * </ng-template>
 * ```
 */
@Directive({ selector: "[bzkRowDef]" })
export class BzkRowDef<T = unknown> {
  readonly template = inject<TemplateRef<{ $implicit: T }>>(TemplateRef);
}
