import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";

export type IconName =
  | "land-plot"
  | "charger"
  | "charging-cards"
  | "charging-records"
  | "load-management"
  | "status-log"
  | "files-management"
  | "hierarchy"
  | "notifications"
  | "admin"
  | "super-admin"
  | "tool"
  | "development"
  | "dashboard"
  | "assets"
  | "task-history"
  | "commissioning"
  | "valorization"
  | "transactions"
  | "fleet-token"
  | "partners-emsp"
  | "roaming"
  | "users-settings";

export interface IconData {
  readonly name: IconName;
  readonly svg: string;
}

const iconImports: Record<IconName, () => Promise<{ default: IconData }>> = {
  "land-plot": () => import("./icons/land-plot"),
  charger: () => import("./icons/charger"),
  "charging-cards": () => import("./icons/charging-cards"),
  "charging-records": () => import("./icons/charging-records"),
  "load-management": () => import("./icons/load-management"),
  "status-log": () => import("./icons/status-log"),
  "files-management": () => import("./icons/files-management"),
  hierarchy: () => import("./icons/hierarchy"),
  notifications: () => import("./icons/notifications"),
  admin: () => import("./icons/admin"),
  "super-admin": () => import("./icons/super-admin"),
  tool: () => import("./icons/tool"),
  development: () => import("./icons/development"),
  dashboard: () => import("./icons/dashboard"),
  assets: () => import("./icons/assets"),
  "task-history": () => import("./icons/task-history"),
  commissioning: () => import("./icons/commissioning"),
  valorization: () => import("./icons/valorization"),
  transactions: () => import("./icons/transactions"),
  "fleet-token": () => import("./icons/fleet-token"),
  "partners-emsp": () => import("./icons/partners-emsp"),
  roaming: () => import("./icons/roaming"),
  "users-settings": () => import("./icons/users-settings"),
};

@Component({
  selector: "bzk-menu-icon",
  imports: [],
  template: `<span [innerHTML]="sanitizedSvg()"></span>`,
  styles: `
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      color: white;
    }

    span {
      display: flex;
      width: 100%;
      height: 100%;
    }

    :host ::ng-deep svg {
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuIcon {
  private readonly sanitizer = inject(DomSanitizer);

  public key = input.required<IconName>();

  private readonly svgContent = signal<string>("");

  public sanitizedSvg = computed(() => {
    // Safe to bypass as SVGs are defined in local icon files, not user input
    return this.sanitizer.bypassSecurityTrustHtml(this.svgContent());
  });

  constructor() {
    effect(() => {
      const key = this.key();
      iconImports[key]().then((mod) => {
        this.svgContent.set(mod.default.svg);
      });
    });
  }
}
