import { Component } from "@angular/core";
import { Breadcrumbs } from "bazik/shell";

@Component({
  imports: [Breadcrumbs],
  selector: `app-breadcrumbs-page`,
  template: `
    <bzk-breadcrumbs>
      <span bzk-breadcrumb-entry>Main page</span>
    </bzk-breadcrumbs>
  `,
})
export class BreadcrumbsMainPage {}
