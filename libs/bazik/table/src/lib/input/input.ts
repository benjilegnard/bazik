import { Component, input } from "@angular/core";

@Component({
  selector: "bzk-input, input[bzk-input], select[bzk-input]",
  imports: [],
  template: `<ng-content />`,
  host: {
    "[attr.placeholder]": "placeholder()",
  },
  styles: `
    :host {
      width: 100%;
      height: 40px;
      padding: 8px 12px;
      border: 1px solid var(--bzk-color-border-subtle);
      border-radius: 4px;
      background: #fff;
      font-family: var(--bzk-font-family-sans);
      font-size: 14px;
      font-weight: var(--bzk-font-weight-400);
      line-height: 20px;
      color: var(--bzk-color-foreground-primary);
      outline: none;
      transition: border-color 0.15s ease;
    }

    :host::placeholder {
      color: rgba(0, 0, 0, 0.4);
    }

    :host:focus {
      border-color: var(--bzk-color-background-selected);
    }

    :host:hover {
      border-color: var(--bzk-color-foreground-primary);
    }
  `,
})
export class Input {
  placeholder = input<string>("");
}
