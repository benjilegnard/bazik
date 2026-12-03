import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { ShellPage } from "./shell-page";

describe("ShellPage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShellPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it("renders heading and navigation links", async () => {
    const fixture = TestBed.createComponent(ShellPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("h2")?.textContent).toContain("Shell");
    expect(compiled.querySelectorAll(".links a").length).toBe(2);
  });
});
