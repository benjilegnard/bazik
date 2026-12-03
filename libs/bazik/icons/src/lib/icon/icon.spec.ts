import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Component, signal } from "@angular/core";
import { Icon, IconSize } from "./icon";

@Component({
  imports: [Icon],
  template: `<bzk-icon name="edit" [size]="size()" [filled]="filled()" />`,
})
class TestHost {
  size = signal<IconSize>("md");
  filled = signal(false);
}

describe("Icon", () => {
  let fixture: ComponentFixture<TestHost>;
  let host: TestHost;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  function icon(): HTMLElement {
    return fixture.nativeElement.querySelector("bzk-icon");
  }

  it("should create", () => {
    expect(icon()).toBeTruthy();
  });

  it("should render the icon name", () => {
    const span = fixture.nativeElement.querySelector(
      ".material-symbols-rounded",
    );
    expect(span.textContent.trim()).toBe("edit");
  });

  it("should be hidden from assistive technologies", () => {
    expect(icon().getAttribute("aria-hidden")).toBe("true");
  });

  it("should default to the md size", () => {
    expect(icon().classList).toContain("size-md");
  });

  it("should reflect the size input as a host class", () => {
    host.size.set("xs");
    fixture.detectChanges();
    expect(icon().classList).toContain("size-xs");
    expect(icon().classList).not.toContain("size-md");
  });

  it("should toggle the filled class", () => {
    expect(icon().classList).not.toContain("filled");
    host.filled.set(true);
    fixture.detectChanges();
    expect(icon().classList).toContain("filled");
  });
});
