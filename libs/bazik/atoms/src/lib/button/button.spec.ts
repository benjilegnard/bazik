import { Component, signal } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Button, ButtonSize, ButtonVariant } from "./button";

@Component({
  imports: [Button],
  template: `
    <button bzk-button type="button" [variant]="variant()" [size]="size()">
      Save
    </button>
  `,
})
class TestHost {
  variant = signal<ButtonVariant>("primary");
  size = signal<ButtonSize>("md");
}

describe("Button", () => {
  let fixture: ComponentFixture<TestHost>;
  let host: TestHost;
  let button: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector("button[bzk-button]");
  });

  it("should create on a native button host", () => {
    expect(button).toBeTruthy();
    expect(button.textContent?.trim()).toBe("Save");
  });

  it("should default to the primary md variant", () => {
    expect(button.classList).toContain("primary");
    expect(button.classList).toContain("md");
  });

  it("should reflect variant and size as host classes", () => {
    host.variant.set("secondary");
    host.size.set("lg");
    fixture.detectChanges();
    expect(button.classList).toContain("secondary");
    expect(button.classList).toContain("lg");
    expect(button.classList).not.toContain("primary");
  });
});
