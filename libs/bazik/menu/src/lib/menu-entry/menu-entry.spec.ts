import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MenuEntry } from "./menu-entry";

describe("MenuEntry", () => {
  let component: MenuEntry;
  let fixture: ComponentFixture<MenuEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuEntry],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuEntry);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    fixture.componentRef.setInput("icon", "land-plot");
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it("should render the icon", () => {
    fixture.componentRef.setInput("icon", "charger");
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const iconContainer = compiled.querySelector(".icon-container");
    expect(iconContainer).toBeTruthy();
    expect(iconContainer?.querySelector("bzk-menu-icon")).toBeTruthy();
  });

  it("should have active class when active input is true", () => {
    fixture.componentRef.setInput("icon", "land-plot");
    fixture.componentRef.setInput("active", true);
    fixture.detectChanges();

    const hostElement = fixture.nativeElement as HTMLElement;
    expect(hostElement.classList.contains("active")).toBe(true);
  });

  it("should not have active class when active input is false", () => {
    fixture.componentRef.setInput("icon", "land-plot");
    fixture.componentRef.setInput("active", false);
    fixture.detectChanges();

    const hostElement = fixture.nativeElement as HTMLElement;
    expect(hostElement.classList.contains("active")).toBe(false);
  });

  it("should show label with expanded class when expanded is true", () => {
    fixture.componentRef.setInput("icon", "land-plot");
    fixture.componentRef.setInput("expanded", true);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const label = compiled.querySelector(".label");
    expect(label).toBeTruthy();
    expect(label?.classList.contains("expanded")).toBe(true);
  });

  it("should show label without expanded class when expanded is false", () => {
    fixture.componentRef.setInput("icon", "land-plot");
    fixture.componentRef.setInput("expanded", false);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const label = compiled.querySelector(".label");
    expect(label).toBeTruthy();
    expect(label?.classList.contains("expanded")).toBe(false);
  });

  it("should default expanded to true", () => {
    fixture.componentRef.setInput("icon", "land-plot");
    fixture.detectChanges();

    expect(component.expanded()).toBe(true);
  });

  it("should default active to false", () => {
    fixture.componentRef.setInput("icon", "land-plot");
    fixture.detectChanges();

    expect(component.active()).toBe(false);
  });
});
