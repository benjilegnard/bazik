import { Component, viewChild } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { TogglerButton } from "../toggler-button/toggler-button";

import { ToggledBy } from "./toggled-by";

@Component({
  imports: [TogglerButton, ToggledBy],
  template: `
    <button evp-toggler-button #toggle>Toggle</button>
    <ng-template [evpToggledBy]="toggle">
      <div class="content">Toggled content</div>
    </ng-template>
  `,
})
class TestHost {
  readonly toggle = viewChild.required<TogglerButton>("toggle");
}

describe("ToggledBy", () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should not render content when inactive", () => {
    const content = fixture.nativeElement.querySelector(".content");
    expect(content).toBeNull();
  });

  it("should render content when active", async () => {
    fixture.componentInstance.toggle().active.set(true);
    fixture.detectChanges();
    await fixture.whenStable();

    const content = fixture.nativeElement.querySelector(".content");
    expect(content).toBeTruthy();
  });

  it("should remove content when toggled back to inactive", async () => {
    const toggle = fixture.componentInstance.toggle();
    toggle.active.set(true);
    fixture.detectChanges();
    await fixture.whenStable();

    toggle.active.set(false);
    fixture.detectChanges();
    await fixture.whenStable();

    const content = fixture.nativeElement.querySelector(".content");
    expect(content).toBeNull();
  });
});
