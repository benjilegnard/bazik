import { Component } from "@angular/core";
import { Breadcrumbs } from "bazik/shell";
import { RouterLink } from "@angular/router";

@Component({
  imports: [Breadcrumbs, RouterLink],
  selector: `app-breadcrumbs-details-page`,
  template: `
    <bzk-breadcrumbs class="breadcrumbs">
      <a bzk-breadcrumb-entry routerLink="..">Main page</a>
      <span bzk-breadcrumb-entry>Details page</span>
    </bzk-breadcrumbs>
  `,
})
export class BreadcrumbsDetailsPage {}
