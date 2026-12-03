import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MapButtons } from "./map-buttons";

describe("MapButtons", () => {
  let component: MapButtons;
  let fixture: ComponentFixture<MapButtons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapButtons],
    }).compileComponents();

    fixture = TestBed.createComponent(MapButtons);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should not render the toggle when not expandable", () => {
    expect(
      fixture.nativeElement.querySelector("button[bzk-map-icon-button]"),
    ).toBeNull();
    expect(
      fixture.nativeElement
        .querySelector(".projected")
        .classList.contains("hidden"),
    ).toBe(false);
  });

  it("should collapse projected content and toggle on click when expandable", async () => {
    fixture.componentRef.setInput("expandable", true);
    await fixture.whenStable();

    const projected: HTMLElement =
      fixture.nativeElement.querySelector(".projected");
    expect(projected.classList.contains("hidden")).toBe(true);

    const toggle: HTMLButtonElement = fixture.nativeElement.querySelector(
      "button[bzk-map-icon-button]",
    );
    toggle.click();
    await fixture.whenStable();

    expect(projected.classList.contains("hidden")).toBe(false);
    expect(fixture.nativeElement.querySelector(".divider")).not.toBeNull();
  });
});
