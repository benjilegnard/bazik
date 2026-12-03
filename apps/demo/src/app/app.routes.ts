import { Route } from "@angular/router";
import { shellRoutes } from "./pages/shell-page/shell.routes";

export const appRoutes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "tabs",
  },
  {
    path: "tabs",
    loadComponent: () =>
      import("./pages/tabs-page/tabs-page").then((m) => m.TabsPage),
  },
  {
    path: "table",
    loadComponent: () =>
      import("./pages/table-page/table-page").then((m) => m.TablePage),
  },
  {
    path: "map",
    loadComponent: () =>
      import("./pages/map-page/map-page").then((m) => m.MapPage),
  },
  {
    path: "lang",
    loadComponent: () =>
      import("./pages/lang-page/lang-page").then((m) => m.LangPage),
  },
  {
    path: "shell",
    loadComponent: () =>
      import("./pages/shell-page/shell-page").then((m) => m.ShellPage),
    children: [...shellRoutes],
  },
];
