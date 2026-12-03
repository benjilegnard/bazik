import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MapIconButton, type MapButtonIcon } from "./map-icon-button";

const ICON: MapButtonIcon = "add";

@Component({
  imports: [MapIconButton],
  template: `
    <button
      bzk-map-icon-button
      [icon]="icon()"
      [active]="active()"
      [disabled]="disabled()"
    ></button>
  `,
})
class TestHost {
  icon = signal<MapButtonIcon>(ICON);
  active = signal(false);
  disabled = signal(false);
}

describe("MapIconButton", () => {
  let fixture: ComponentFixture<TestHost>;
  let host: TestHost;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    host = fixture.componentInstance;
    await fixture.whenStable();
    button = fixture.nativeElement.querySelector("button[bzk-map-icon-button]");
  });

  it("should create on a native button host", () => {
    expect(button).toBeTruthy();
    expect(button.tagName.toLowerCase()).toBe("button");
    expect(button.getAttribute("type")).toBe("button");
  });

  it("should render the icon glyph", () => {
    const glyph: HTMLElement = button.querySelector(
      ".material-symbols-rounded",
    )!;
    expect(glyph.textContent?.trim()).toBe(ICON);
  });

  it("should toggle the active class and aria-pressed", async () => {
    expect(button.classList.contains("active")).toBe(false);
    expect(button.getAttribute("aria-pressed")).toBe("false");

    host.active.set(true);
    await fixture.whenStable();

    expect(button.classList.contains("active")).toBe(true);
    expect(button.getAttribute("aria-pressed")).toBe("true");
  });

  it("should disable the host button", async () => {
    expect(button.disabled).toBe(false);

    host.disabled.set(true);
    await fixture.whenStable();

    expect(button.disabled).toBe(true);
  });
});
