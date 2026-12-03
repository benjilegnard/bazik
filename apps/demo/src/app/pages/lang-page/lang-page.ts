import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LangSelector } from "bazik/lang";

@Component({
  imports: [LangSelector],
  selector: "app-lang-page",
  template: `
    <h2>LangSelector Component</h2>

    <section class="demo-section">
      <h3>Default</h3>
      <bzk-lang-selector
        storageKey="BZK_DEMO_LANG"
        (langChange)="lastChange.set($event)"
      />
      @if (lastChange()) {
        <p class="hint">
          Last emitted: <code>{{ lastChange() }}</code>
        </p>
      }
    </section>

    <section class="demo-section">
      <h3>Without label</h3>
      <bzk-lang-selector [hideLabel]="true" storageKey="BZK_DEMO_LANG" />
    </section>

    <section class="demo-section">
      <h3>Reversed</h3>
      <bzk-lang-selector [reversed]="true" storageKey="BZK_DEMO_LANG" />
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
      .hint {
        margin-top: 0.75rem;
        font-size: 0.875rem;
        color: var(--bzk-color-foreground-secondary);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LangPage {
  protected readonly lastChange = signal<string | null>(null);
}
