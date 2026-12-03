import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { TabButton, TabPanel, Tabs } from "bazik/tabs";
import { Icon } from "bazik/icons";

@Component({
  imports: [TabButton, TabPanel, Tabs, Icon],
  selector: "app-tabs-page",
  template: `
    <h2>Tabs Components</h2>

    <section class="demo-section">
      <h3>TabButtons</h3>
      <div class="tab-row">
        @for (tab of tabs; track tab) {
          <button
            bzk-tab-button
            [class.active]="activeTab() === tab"
            (click)="activeTab.set(tab)"
          >
            {{ tab }}
            @if (tab === "Locations") {
              <div class="custom">
                (custom)
                <bzk-icon [name]="'delete'" [size]="'xs'" (click)="log()" />
              </div>
            }
          </button>
        }
        <button bzk-tab-button disabled>Disabled</button>
      </div>
    </section>

    <section class="demo-section">
      <h3>Tabs (declarative, accessible)</h3>
      <bzk-tabs>
        <bzk-tab-panel label="Overview">
          <p>Overview of the asset.</p>
        </bzk-tab-panel>
        <bzk-tab-panel label="Locations">
          <p>List of locations served by the asset.</p>
        </bzk-tab-panel>
        <bzk-tab-panel label="Stations">
          <p>Stations attached to this asset.</p>
        </bzk-tab-panel>
      </bzk-tabs>
    </section>
  `,
  styles: [
    `
      .demo-section {
        margin-top: 1rem;
        padding: 1.5rem;
        background: #fff;
        border-radius: 8px;
      }
      .tab-row {
        display: flex;
        flex-direction: row;
      }
      .custom {
        display: flex;
        align-items: center;
        font-style: italic;
        gap: var(--bzk-size-spacing-050);
        max-height: 20px;
        font-weight: var(--bzk-font-weight-400);
        margin-left: var(--bzk-size-spacing-100);

        bzk-icon {
          padding: var(--bzk-size-spacing-050);
          border-radius: var(--bzk-size-radius-rounded);
          &:hover {
            background-color: var(--bzk-color-background-transparent-active);
          }
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsPage {
  protected readonly tabs = ["Overview", "Locations", "Stations", "Sessions"];
  protected readonly activeTab = signal<string>("Overview");

  log() {
    console.log("I'm a log");
  }
}
