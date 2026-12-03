import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SidePanel } from "./side-panel";

describe("SidePanel", () => {
  let fixture: ComponentFixture<SidePanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidePanel],
    }).compileComponents();

    fixture = TestBed.createComponent(SidePanel);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should not render the panel or backdrop by default", () => {
    expect(
      fixture.nativeElement.querySelector(".side-panel-container"),
    ).toBeNull();
    expect(fixture.nativeElement.querySelector(".backdrop")).toBeNull();
  });

  it("should render the backdrop and container when opened is true", () => {
    fixture.componentRef.setInput("opened", true);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector(".side-panel-container"),
    ).toBeTruthy();
    expect(fixture.nativeElement.querySelector(".backdrop")).toBeTruthy();
  });

  it("should close and emit on backdrop click", () => {
    let closedCount = 0;
    fixture.componentInstance.dismissed.subscribe(() => (closedCount += 1));
    fixture.componentRef.setInput("opened", true);
    fixture.detectChanges();

    fixture.nativeElement.querySelector(".backdrop").click();
    fixture.detectChanges();

    expect(fixture.componentInstance.opened()).toBe(false);
    expect(closedCount).toBe(1);
  });

  it("should not project a title when none is provided", () => {
    fixture.componentRef.setInput("opened", true);
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector(
      ".side-panel-header [bzk-side-panel-header]",
    );
    expect(title).toBeNull();
  });
});

@Component({
  imports: [SidePanel],
  template: `
    <bzk-side-panel [(opened)]="open">
      <h2 bzk-side-panel-header>Panel title</h2>
      <p class="body">Body content</p>
    </bzk-side-panel>
  `,
})
class TestHost {
  open = signal(true);
}

describe("SidePanel with header", () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it("should project the title into the header row, not the body", () => {
    const title = fixture.nativeElement.querySelector(
      ".side-panel-header [bzk-side-panel-header]",
    );
    expect(title?.textContent).toContain("Panel title");
  });

  it("should render a close button with an icon", () => {
    const button = fixture.nativeElement.querySelector(
      ".side-panel-header .close-button",
    );
    expect(button).toBeTruthy();
    expect(button.querySelector("bzk-icon")).toBeTruthy();
  });

  it("should close the panel when the close button is clicked", () => {
    fixture.nativeElement
      .querySelector(".side-panel-header .close-button")
      .click();
    fixture.detectChanges();

    expect(fixture.componentInstance.open()).toBe(false);
  });
});
