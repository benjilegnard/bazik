import { ChangeDetectionStrategy, Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TabPanel } from "../tab-panel/tab-panel";
import { Tabs } from "./tabs";

@Component({
  imports: [Tabs, TabPanel],
  template: `
    <bzk-tabs>
      <bzk-tab-panel label="One">
        <p class="content-one">first</p>
      </bzk-tab-panel>
      <bzk-tab-panel label="Two">
        <p class="content-two">second</p>
      </bzk-tab-panel>
      <bzk-tab-panel label="Three">
        <p class="content-three">third</p>
      </bzk-tab-panel>
    </bzk-tabs>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class HostComponent {}

describe("Tabs", () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    host = fixture.nativeElement as HTMLElement;
  });

  function tabs(): HTMLButtonElement[] {
    return Array.from(host.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  }

  function activePanel(): HTMLElement | null {
    return host.querySelector<HTMLElement>('[role="tabpanel"]');
  }

  it("renders one tab per projected panel with the panel label", () => {
    const buttons = tabs();
    expect(buttons.map((b) => b.textContent?.trim())).toEqual([
      "One",
      "Two",
      "Three",
    ]);
  });

  it("selects the first panel by default", () => {
    const buttons = tabs();
    expect(buttons[0].getAttribute("aria-selected")).toBe("true");
    expect(buttons[1].getAttribute("aria-selected")).toBe("false");
    expect(activePanel()?.querySelector(".content-one")).toBeTruthy();
  });

  it("wires roving tabindex (active=0, others=-1)", () => {
    const buttons = tabs();
    expect(buttons[0].getAttribute("tabindex")).toBe("0");
    expect(buttons[1].getAttribute("tabindex")).toBe("-1");
    expect(buttons[2].getAttribute("tabindex")).toBe("-1");
  });

  it("wires aria-controls / aria-labelledby between tab and panel", () => {
    const buttons = tabs();
    const panel = activePanel();
    expect(panel).not.toBeNull();
    expect(buttons[0].getAttribute("aria-controls")).toBe(panel?.id);
    expect(panel?.getAttribute("aria-labelledby")).toBe(buttons[0].id);
  });

  it("switches selection on click", () => {
    const buttons = tabs();
    buttons[1].click();
    fixture.detectChanges();
    expect(buttons[1].getAttribute("aria-selected")).toBe("true");
    expect(activePanel()?.querySelector(".content-two")).toBeTruthy();
  });

  it("moves selection with ArrowRight (wraps around)", () => {
    const buttons = tabs();
    buttons[0].dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    fixture.detectChanges();
    expect(buttons[1].getAttribute("aria-selected")).toBe("true");

    buttons[1].dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    fixture.detectChanges();
    expect(buttons[2].getAttribute("aria-selected")).toBe("true");

    buttons[2].dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    fixture.detectChanges();
    expect(buttons[0].getAttribute("aria-selected")).toBe("true");
  });

  it("moves selection with ArrowLeft (wraps around)", () => {
    const buttons = tabs();
    buttons[0].dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }),
    );
    fixture.detectChanges();
    expect(buttons[2].getAttribute("aria-selected")).toBe("true");
  });

  it("jumps to the last tab on End and the first on Home", () => {
    const buttons = tabs();
    buttons[0].dispatchEvent(
      new KeyboardEvent("keydown", { key: "End", bubbles: true }),
    );
    fixture.detectChanges();
    expect(buttons[2].getAttribute("aria-selected")).toBe("true");

    buttons[2].dispatchEvent(
      new KeyboardEvent("keydown", { key: "Home", bubbles: true }),
    );
    fixture.detectChanges();
    expect(buttons[0].getAttribute("aria-selected")).toBe("true");
  });
});
