import { TestBed } from "@angular/core/testing";
import { TabsPage } from "./tabs-page";

describe("TabsPage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsPage],
    }).compileComponents();
  });

  it("renders one tab-button per configured tab plus a disabled one, and an bzk-tabs block", async () => {
    const fixture = TestBed.createComponent(TabsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const tabButtons = compiled.querySelectorAll(
      ".tab-row button[bzk-tab-button]",
    );
    // 4 tabs in `tabs` array + 1 disabled
    expect(tabButtons.length).toBe(5);
    expect(tabButtons[tabButtons.length - 1].hasAttribute("disabled")).toBe(
      true,
    );

    const bzkTabs = compiled.querySelector("bzk-tabs");
    expect(bzkTabs).toBeTruthy();
    // Tabs renders one [role=tab] per projected bzk-tab-panel
    expect(bzkTabs?.querySelectorAll('[role="tab"]').length).toBe(3);
  });

  it("updates activeTab when a tab-button is clicked", async () => {
    const fixture = TestBed.createComponent(TabsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const buttons = Array.from(
      compiled.querySelectorAll<HTMLButtonElement>(
        ".tab-row button[bzk-tab-button]",
      ),
    );
    expect(buttons[0].classList.contains("active")).toBe(true);

    buttons[1].click();
    fixture.detectChanges();
    expect(buttons[1].classList.contains("active")).toBe(true);
    expect(buttons[0].classList.contains("active")).toBe(false);
  });
});
