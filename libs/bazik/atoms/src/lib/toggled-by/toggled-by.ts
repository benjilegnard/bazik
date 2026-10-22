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
  selector: "[evpToggledBy]",
})
export class ToggledBy {
  readonly evpToggledBy = input.required<TogglerButton>();

  private readonly templateRef = inject(TemplateRef);
  private readonly viewContainerRef = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      if (this.evpToggledBy().active()) {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear();
      }
    });
  }
}
