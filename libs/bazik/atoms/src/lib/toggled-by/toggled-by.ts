import {
  Directive,
  effect,
  inject,
  input,
  TemplateRef,
  ViewContainerRef,
} from "@angular/core";

import { TogglerButton } from "../toggler-button/toggler-button";

@Directive({
  selector: "[bzkToggledBy]",
})
export class ToggledBy {
  readonly bzkToggledBy = input.required<TogglerButton>();

  private readonly templateRef = inject(TemplateRef);
  private readonly viewContainerRef = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      if (this.bzkToggledBy().active()) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear();
      }
    });
  }
}
