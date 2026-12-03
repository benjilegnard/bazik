import { ComponentFixture, TestBed } from "@angular/core/testing";

import { getTranslocoTestingModule } from "../../testing/transloco-testing";
import { Menu } from "./menu";

describe("Menu", () => {
  let component: Menu;
  let fixture: ComponentFixture<Menu>;

  beforeEach(async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [Menu, getTranslocoTestingModule()],
    }).compileComponents();

    fixture = TestBed.createComponent(Menu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should have 23 menu entries", () => {
    expect(component.entries.length).toBe(23);
  });

  it("should start collapsed", () => {
    expect(component.expanded()).toBe(false);
  });

  it("should start with first entry selected", () => {
    expect(component.selectedIndex()).toBe(0);
  });

  it("should toggle expanded state", () => {
    expect(component.expanded()).toBe(false);

    component.toggle();
    expect(component.expanded()).toBe(true);

    component.toggle();
    expect(component.expanded()).toBe(false);
  });

  it("should render all menu entries", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const entries = compiled.querySelectorAll("bzk-menu-entry");
    expect(entries.length).toBe(23);
  });

  it("should render the handle button", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const handleButton = compiled.querySelector(".handle-button");
    expect(handleButton).toBeTruthy();
  });

  it("should add expanded class to menu when expanded", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const menu = compiled.querySelector(".menu");

    expect(menu?.classList.contains("expanded")).toBe(false);

    component.toggle();
    fixture.detectChanges();

    expect(menu?.classList.contains("expanded")).toBe(true);
  });

  it("should add expanded class to arrow-icon when expanded", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const arrowIcon = compiled.querySelector(".arrow-icon");

    expect(arrowIcon?.classList.contains("expanded")).toBe(false);

    component.toggle();
    fixture.detectChanges();

    expect(arrowIcon?.classList.contains("expanded")).toBe(true);
  });

  it("should toggle when handle button is clicked", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const handleButton = compiled.querySelector(".handle") as HTMLButtonElement;

    expect(component.expanded()).toBe(false);

    handleButton.click();
    fixture.detectChanges();

    expect(component.expanded()).toBe(true);
  });

  it("should have correct entry data structure", () => {
    const firstEntry = component.entries[0];
    expect(firstEntry.translationKey).toBe("bzkMenu.DASHBOARD");
    expect(firstEntry.icon).toBe("dashboard");
  });

  it("should render the background element", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const background = compiled.querySelector(".background");
    expect(background).toBeTruthy();
  });

  it("should render the handle shape SVG", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const handleShape = compiled.querySelector(".handle-shape");
    expect(handleShape).toBeTruthy();
    expect(handleShape?.tagName.toLowerCase()).toBe("svg");
  });

  it("should render the arrow icon SVG", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const arrowIcon = compiled.querySelector(".arrow-icon");
    expect(arrowIcon).toBeTruthy();
    expect(arrowIcon?.tagName.toLowerCase()).toBe("svg");
  });
});
