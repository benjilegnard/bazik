import { ComponentFixture, TestBed } from "@angular/core/testing";

import { TogglerButton } from "./toggler-button";

describe("TogglerButton", () => {
  let component: TogglerButton;
  let fixture: ComponentFixture<TogglerButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TogglerButton],
    }).compileComponents();

    fixture = TestBed.createComponent(TogglerButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should not have active class by default", () => {
    expect(fixture.nativeElement.classList.contains("active")).toBe(false);
  });

  it("should have active class when active is true", () => {
    component.active.set(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.classList.contains("active")).toBe(true);
  });
});
