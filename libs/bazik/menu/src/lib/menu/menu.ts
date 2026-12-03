import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { TranslocoPipe } from "@jsverse/transloco";

import { providers } from "../../providers";
import { MenuEntry } from "../menu-entry/menu-entry";
import { IconName } from "../menu-icon/menu-icon";

interface EntryData {
  translationKey: string;
  icon: IconName;
  displayed: boolean;
}

const entries: EntryData[] = [
  { translationKey: "bzkMenu.DASHBOARD", icon: "dashboard", displayed: true },
  { translationKey: "bzkMenu.ASSETS", icon: "assets", displayed: true },
  {
    translationKey: "bzkMenu.TASK_HISTORY",
    icon: "task-history",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.COMMISSIONING",
    icon: "commissioning",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.PRICING_GRIDS",
    icon: "valorization",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.TRANSACTIONS",
    icon: "transactions",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.FLEET_TOKEN",
    icon: "fleet-token",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.PARTNERS_EMSP",
    icon: "partners-emsp",
    displayed: true,
  },
  { translationKey: "bzkMenu.ROAMING", icon: "roaming", displayed: true },
  {
    translationKey: "bzkMenu.USER_MANAGEMENT",
    icon: "users-settings",
    displayed: true,
  },
  { translationKey: "bzkMenu.LOCATION", icon: "land-plot", displayed: true },
  {
    translationKey: "bzkMenu.CHARGING_INFRASTRUCTURE",
    icon: "charger",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.CHARGING_BADGES",
    icon: "charging-cards",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.CHARGING_RECORDS",
    icon: "charging-records",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.LOAD_MANAGEMENT",
    icon: "load-management",
    displayed: true,
  },
  { translationKey: "bzkMenu.STATUS_LOG", icon: "status-log", displayed: true },
  {
    translationKey: "bzkMenu.PROTOCOLS",
    icon: "files-management",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.ORGANISATION",
    icon: "hierarchy",
    displayed: true,
  },
  {
    translationKey: "bzkMenu.NOTIFICATIONS",
    icon: "notifications",
    displayed: true,
  },
  { translationKey: "bzkMenu.ADMINISTRATION", icon: "admin", displayed: true },
  {
    translationKey: "bzkMenu.SUPER_ADMINISTRATION",
    icon: "super-admin",
    displayed: true,
  },
  { translationKey: "bzkMenu.OPERATIONS", icon: "tool", displayed: true },
  {
    translationKey: "bzkMenu.DEVELOPMENT",
    icon: "development",
    displayed: true,
  },
];

@Component({
  selector: "bzk-menu",
  imports: [MenuEntry, TranslocoPipe],
  providers,
  template: `
    <nav class="menu" [class.expanded]="expanded()">
      <div class="background"></div>
      <div class="menu-content">
        <div class="menu-wrapper scroll-shadows">
          @for (entry of entries; track $index) {
            <bzk-menu-entry
              [icon]="entry.icon"
              [expanded]="expanded()"
              [active]="selectedIndex() === $index"
              (click)="selectEntry($index)"
              [attr.title]="entry.translationKey | transloco"
            >
              {{ entry.translationKey | transloco }}
            </bzk-menu-entry>
          }
        </div>
      </div>
      <div class="handle-container">
        <button
          class="handle"
          [attr.aria-label]="
            expanded()
              ? ('bzkMenu.COLLAPSE' | transloco)
              : ('bzkMenu.EXPAND' | transloco)
          "
          (click)="toggle()"
        >
          <svg
            class="handle-shape"
            viewBox="0 0 40 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M40 64C40 52 32.4 48 26 48H20C8.95431 48 0 39.0457 0 28C0 16.9543 8.95431 8 20 8H26C32.4 8 40 6 40 0V64Z"
              fill="white"
            />
          </svg>
          <div class="handle-button">
            <svg
              class="arrow-icon"
              viewBox="0 0 13.5 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              [class.expanded]="expanded()"
            >
              <path
                d="M0 11.25V0.75C0 0.3375 0.3375 0 0.75 0C1.1625 0 1.5 0.3375 1.5 0.75V11.25C1.5 11.6625 1.1625 12 0.75 12C0.3375 12 0 11.6625 0 11.25ZM13.2825 5.4675L9.5325 1.7175C9.3825 1.5675 9.195 1.5 9 1.5C8.805 1.5 8.6175 1.575 8.4675 1.7175C8.175 2.01 8.175 2.4825 8.4675 2.775L10.9425 5.25H3.75C3.3375 5.25 3 5.5875 3 6C3 6.4125 3.3375 6.75 3.75 6.75H10.935L8.475 9.21C8.1825 9.5025 8.1825 9.975 8.475 10.2675C8.7675 10.56 9.24 10.56 9.5325 10.2675L13.2825 6.5175C13.575 6.225 13.575 5.7525 13.2825 5.46V5.4675Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </button>
      </div>
    </nav>
  `,
  styleUrls: ["./scroll-shadows.css"],
  styles: `
    :host {
      display: block;
      position: relative;
      height: 100vh;
      overflow: hidden;
      --menu-top: 88px;
      --menu-bottom: 16px;
      --menu-expanded-width: 244px;
      --menu-collapsd-width: 80px;
    }

    .menu {
      position: relative;
      height: 100%;
      width: var(--menu-collapsd-width);
      transition: width 0.3s ease;
    }

    .menu.expanded {
      width: 244px;
    }

    .background {
      position: absolute;
      top: 0;
      left: 0;
      bottom: 0;
      width: 100%;
      background-color: var(--bzk-color-foreground-selected);
      box-shadow: inset -4px 0 8px 0 rgba(0, 0, 0, 0.16);
    }

    .menu-content {
      position: relative;
      padding-top: var(--menu-top);
    }

    .menu-wrapper {
      display: flex;
      flex-direction: column;
      gap: 16px;
      height: calc(100vh - var(--menu-top) - var(--menu-bottom));
      overflow-y: auto;
      overflow-x: hidden;
      padding-left: 16px;
      padding-right: 16px;
      --scroll-shadow-bg: var(--bzk-color-foreground-selected);
      --scroll-shadow-color: rgba(0, 0, 0, 0.2);
    }

    .handle-container {
      position: absolute;
      top: 0;
      right: 0;
      filter: drop-shadow(0 4px 4px rgba(0, 0, 0, 0.16));
    }

    .handle {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: center;
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
    }

    .handle-shape {
      width: 40px;
      height: 64px;
    }

    .handle-button {
      position: absolute;
      top: 12px;
      left: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      background-color: white;
      border: 1px solid var(--bzk-color-border-default);
      border-radius: 50%;
      box-shadow:
        0 1px 1px 0 rgba(112, 152, 167, 0.64),
        0 6px 8px 0 rgba(183, 203, 211, 0.32);
      color: var(--bzk-color-background-brand-default);
    }

    .arrow-icon {
      width: 16px;
      height: 16px;
      transform-origin: 8px 8px;
    }

    .arrow-icon.expanded {
      transform: rotate(180deg);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Menu {
  public readonly entries = entries.filter((entry) => !!entry.displayed);
  public expanded = signal(false);
  public selectedIndex = signal(0);

  public toggle(): void {
    this.expanded.update((value) => !value);
  }

  public selectEntry(index: number): void {
    this.selectedIndex.set(index);
  }
}
