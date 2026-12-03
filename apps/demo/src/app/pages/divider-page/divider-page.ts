import { ChangeDetectionStrategy, Component } from "@angular/core";
import { Divider } from "bazik";

@Component({
  imports: [Divider],
  selector: "app-divider-page",
  template: `
    <h2>Divider Component</h2>
    <section class="demo-section">
      <h3>Horizontal</h3>
      <p>Above</p>
      <bzk-divider direction="horizontal" />
      <p>Below</p>
    </section>
    <section class="demo-section">
      <h3>Vertical</h3>
      <div class="vertical-row">
        <span>Left</span>
        <bzk-divider direction="vertical" />
        <span>Right</span>
      </div>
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
      .vertical-row {
        display: flex;
        align-items: center;
        gap: 1rem;
        height: 80px;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DividerPage {}
