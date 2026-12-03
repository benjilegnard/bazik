import { ChangeDetectionStrategy, Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { TabPanel } from "./tab-panel";

@Component({
  imports: [TabPanel],
  template: `<bzk-tab-panel label="Overview">Overview content</bzk-tab-panel>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class HostComponent {}

describe("TabPanel", () => {
  let fixture: ComponentFixture<HostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();
  });

  it("exposes the label and a non-null templateRef", () => {
    const panel = fixture.debugElement.children[0]
      .componentInstance as TabPanel;
    expect(panel.label()).toBe("Overview");
    expect(panel.templateRef()).toBeTruthy();
  });
});
