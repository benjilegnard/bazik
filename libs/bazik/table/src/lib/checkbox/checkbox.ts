import { Component, model } from "@angular/core";

export type CheckboxState =
  | "checked"
  | "unchecked"
  | "disabled"
  | "undetermined";

@Component({
  selector: "bzk-checkbox",
  imports: [],
  template: `
    <label class="checkbox">
      <input
        type="checkbox"
        [checked]="state() === 'checked'"
        [indeterminate]="state() === 'undetermined'"
        [disabled]="state() === 'disabled'"
        (change)="toggle()"
      />
      <span class="checkmark"></span>
    </label>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .checkbox {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      cursor: pointer;
    }

    .checkbox input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }

    .checkmark {
      box-sizing: border-box;
      width: 18px;
      height: 18px;
      border: 2px solid var(--bzk-color-border-subtle);
      border-radius: 3px;
      background: #fff;
    }

    .checkbox input:checked ~ .checkmark {
      background: var(--bzk-color-background-selected);
      border-color: var(--bzk-color-background-selected);
    }

    .checkbox input:checked ~ .checkmark::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 5px;
      height: 9px;
      border: solid #fff;
      border-width: 0 2px 2px 0;
      transform: translate(-50%, -60%) rotate(45deg);
    }

    .checkbox input:indeterminate ~ .checkmark {
      background: var(--bzk-color-background-selected);
      border-color: var(--bzk-color-background-selected);
    }

    .checkbox input:indeterminate ~ .checkmark::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 10px;
      height: 2px;
      background: #fff;
      transform: translate(-50%, -50%);
    }

    .checkbox input:disabled ~ .checkmark {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .checkbox:hover .checkmark {
      border-color: var(--bzk-color-background-selected);
    }
  `,
})
export class Checkbox {
  state = model<CheckboxState>("unchecked");

  toggle() {
    if (this.state() === "disabled") return;
    this.state.set(this.state() === "checked" ? "unchecked" : "checked");
  }
}
