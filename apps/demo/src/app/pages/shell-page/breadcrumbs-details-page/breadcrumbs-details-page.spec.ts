import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { BreadcrumbsDetailsPage } from "./breadcrumbs-details-page";

describe("BreadcrumbsDetailsPage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbsDetailsPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it("renders breadcrumb link and current details label", async () => {
    const fixture = TestBed.createComponent(BreadcrumbsDetailsPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(
      compiled.querySelector("a[bzk-breadcrumb-entry]")?.textContent,
    ).toContain("Main page");
    expect(
      compiled.querySelector("span[bzk-breadcrumb-entry]")?.textContent,
    ).toContain("Details page");
  });
});
