import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  input,
  viewChild,
} from "@angular/core";

/**
 * A single panel inside an `<bzk-tabs>` group. The label is shown as the tab
 * button; the projected content is rendered when the panel is active via
 * `<ng-template>` + `*ngTemplateOutlet` in the parent.
 *
 * ```html
 * <bzk-tabs>
 *   <bzk-tab-panel label="Overview">Overview content</bzk-tab-panel>
 *   <bzk-tab-panel label="Locations">Locations content</bzk-tab-panel>
 * </bzk-tabs>
 * ```
 */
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
