import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";
import { Button } from "bazik/atoms";
import {
  Breadcrumbs,
  Page,
  PageContent,
  PageHeader,
  SidePanel,
} from "bazik/shell";

@Component({
  imports: [
    RouterLink,
    RouterOutlet,
    Button,
    Breadcrumbs,
    Page,
    PageContent,
    PageHeader,
    SidePanel,
  ],
  selector: "app-shell-page",
  template: `
    <h2>Shell</h2>

    <section class="demo-section">
      <h3>Breadcrumbs (routed)</h3>
      <router-outlet />
      <div class="links">
        <a routerLink=".">Go to Main</a>
        <a routerLink="details">Go to Details</a>
      </div>
    </section>

    <section class="demo-section">
      <h3>PageHeader</h3>
      <div class="framed">
        <bzk-page-header>
          <h1>Plain header</h1>
        </bzk-page-header>
      </div>
      <div class="framed">
        <bzk-page-header [withBackArrow]="true" parentPath=".">
          <h1>With back arrow &amp; actions</h1>
          <ng-container bzk-header-actions>
            <button bzk-button type="button">Create</button>
            <button bzk-button variant="secondary" type="button">Export</button>
          </ng-container>
        </bzk-page-header>
      </div>
    </section>

    <section class="demo-section">
      <h3>PageContent</h3>
      <div class="framed">
        <bzk-page-content>
          <h4>Section title</h4>
          <p>
            PageContent applies consistent padding and a vertical gap between
            projected children.
          </p>
          <p>Another block to illustrate the spacing.</p>
        </bzk-page-content>
      </div>
    </section>

    <section class="demo-section">
      <h3>Page</h3>
      <div class="framed">
        <bzk-page [backArrow]="false" title="Page title">
          <bzk-breadcrumbs bzk-page-breadcrumbs>
            <a bzk-breadcrumb-entry routerLink=".">Home</a>
            <a bzk-breadcrumb-entry routerLink=".">Section</a>
            <span bzk-breadcrumb-entry>Detail</span>
          </bzk-breadcrumbs>
          <ng-container bzk-page-actions>
            <button bzk-button type="button">Save</button>
          </ng-container>
          <p>
            Page composes PageHeader and PageContent, with slots for breadcrumbs
            and actions.
          </p>
        </bzk-page>
      </div>
    </section>

    <section class="demo-section">
      <h3>SidePanel</h3>
      <button bzk-button type="button" (click)="panelOpen.set(true)">
        Open side panel
      </button>
    </section>

    <bzk-side-panel [(opened)]="panelOpen">
      <h2 bzk-side-panel-header>Side panel</h2>
      <p>
        This panel slides in on open and slides out on close (animate.leave).
      </p>
      <button
        bzk-button
        variant="secondary"
        type="button"
        (click)="panelOpen.set(false)"
      >
        Close
      </button>
    </bzk-side-panel>
  `,
  styles: `
    .demo-section {
      margin-top: 1rem;
      padding: 1.5rem;
      background: #fff;
      border-radius: 8px;
    }
    .demo-section h3 {
      margin-top: 0;
    }
    .links {
      display: flex;
      gap: 16px;
      margin-top: 24px;
    }
    .framed {
      border: 1px solid var(--bzk-color-border-subtle);
      border-radius: 8px;
      overflow: hidden;
    }
    .framed + .framed {
      margin-top: 1rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellPage {
  protected panelOpen = signal(false);
}
