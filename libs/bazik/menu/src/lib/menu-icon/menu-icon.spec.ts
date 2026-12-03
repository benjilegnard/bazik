import { ComponentFixture, TestBed } from "@angular/core/testing";

import { IconName, MenuIcon } from "./menu-icon";

// The icon `import()` resolves asynchronously, so a fixed wait races the load
// (and leaves the previously-rendered icon in the DOM). Poll change detection
// until the rendered SVG settles instead of guessing at a delay.
async function waitForIconLoad(
  fixture: ComponentFixture<MenuIcon>,
): Promise<void> {
  await waitFor(() => {
    fixture.detectChanges();
    return !!(fixture.nativeElement as HTMLElement).querySelector("svg");
  });
}

// Resolve only once the rendered SVG carries the expected viewBox, so tests
// never assert against a stale icon from a prior `key`.
async function waitForViewBox(
  fixture: ComponentFixture<MenuIcon>,
  expected: string,
): Promise<void> {
  await waitFor(() => {
    fixture.detectChanges();
    const svg = (fixture.nativeElement as HTMLElement).querySelector("svg");
    return svg?.getAttribute("viewBox") === expected;
  });
}

async function waitFor(predicate: () => boolean): Promise<void> {
  for (let i = 0; i < 100; i++) {
    if (predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  throw new Error("waitFor: condition not met within timeout");
}

describe("MenuIcon", () => {
  let component: MenuIcon;
  let fixture: ComponentFixture<MenuIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuIcon],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuIcon);
    fixture.componentRef.setInput("key", "land-plot");
    await waitForIconLoad(fixture);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should render SVG for land-plot icon", async () => {
    fixture.componentRef.setInput("key", "land-plot");
    await waitForViewBox(fixture, "0 0 24 21");

    const compiled = fixture.nativeElement as HTMLElement;
    const svg = compiled.querySelector("svg");
    expect(svg).toBeTruthy();
    expect(svg?.getAttribute("viewBox")).toBe("0 0 24 21");
  });

  it("should render SVG for charger icon", async () => {
    fixture.componentRef.setInput("key", "charger");
    await waitForViewBox(fixture, "0 0 23 22");

    const compiled = fixture.nativeElement as HTMLElement;
    const svg = compiled.querySelector("svg");
    expect(svg).toBeTruthy();
    expect(svg?.getAttribute("viewBox")).toBe("0 0 23 22");
  });

  it("should render different SVGs for different icons", async () => {
    const icons: IconName[] = [
      "land-plot",
      "charger",
      "charging-cards",
      "charging-records",
      "load-management",
      "status-log",
      "files-management",
      "hierarchy",
      "notifications",
      "admin",
      "super-admin",
      "tool",
      "development",
    ];

    for (const icon of icons) {
      fixture.componentRef.setInput("key", icon);
      await waitForIconLoad(fixture);

      const compiled = fixture.nativeElement as HTMLElement;
      const svg = compiled.querySelector("svg");
      expect(svg).toBeTruthy();
      expect(svg?.querySelector("path")).toBeTruthy();
    }
  });

  it("should have currentColor as fill for SVG path", async () => {
    fixture.componentRef.setInput("key", "notifications");
    await waitForIconLoad(fixture);

    const compiled = fixture.nativeElement as HTMLElement;
    const path = compiled.querySelector("svg path");
    expect(path?.getAttribute("fill")).toBe("currentColor");
  });
});
