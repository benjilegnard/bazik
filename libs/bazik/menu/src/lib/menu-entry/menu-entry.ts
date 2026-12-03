import { ChangeDetectionStrategy, Component, input } from "@angular/core";

import { IconName, MenuIcon } from "../menu-icon/menu-icon";

@Component({
  selector: "bzk-menu-entry",
  imports: [MenuIcon],
  template: `
    <div class="icon-container">
      <bzk-menu-icon [key]="icon()" />
    </div>
    <div class="label" [class.expanded]="expanded()">
      <ng-content />
    </div>
  `,
  host: {
    "[class.active]": "active()",
  },
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 40px;
      padding: 0 8px;
      border-radius: 20px;
      cursor: pointer;
      transition: background-color 0.2s ease;
      flex: 0 0 auto;
      position: relative;
    }
    :host(::after) {
      content: "";
      position: absolute;
      inset: -8px;
    }
    :host(:hover) {
      background-color: rgba(0, 47, 101, 0.4);
    }

    :host(.active) {
      background-color: rgba(0, 47, 101, 0.56);
    }

    .icon-container {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 32px;
      height: 24px;
    }

    .label {
      flex: 1;
      font-family: var(--bzk-font-family-sans);
      font-weight: var(--bzk-font-weight-500);
      font-size: 12px;
      line-height: 16px;
      color: white;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      transition: opacity 0.3s ease-in-out;
    }
    .label.expanded {
      opacity: 1;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuEntry {
  public icon = input.required<IconName>();
  public expanded = input<boolean>(true);
  public active = input<boolean>(false);
}
