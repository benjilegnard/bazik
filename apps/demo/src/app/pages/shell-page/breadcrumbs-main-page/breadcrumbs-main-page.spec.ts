import { TestBed } from "@angular/core/testing";

import { BreadcrumbsMainPage } from "./breadcrumbs-main-page";

describe("BreadcrumbsMainPage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbsMainPage],
    }).compileComponents();
  });

  it("renders the breadcrumbs with main page label", async () => {
    const fixture = TestBed.createComponent(BreadcrumbsMainPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("bzk-breadcrumbs")).toBeTruthy();
    expect(compiled.textContent).toContain("Main page");
  });
});
