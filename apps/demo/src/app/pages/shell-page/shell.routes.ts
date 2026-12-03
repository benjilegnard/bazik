import { Route } from "@angular/router";

export const shellRoutes: Route[] = [
  {
    path: "",
    loadComponent: () =>
      import("./breadcrumbs-main-page/breadcrumbs-main-page").then(
        (m) => m.BreadcrumbsMainPage,
      ),
  },
  {
    path: "details",
    loadComponent: () =>
      import("./breadcrumbs-details-page/breadcrumbs-details-page").then(
        (m) => m.BreadcrumbsDetailsPage,
      ),
  },
];
