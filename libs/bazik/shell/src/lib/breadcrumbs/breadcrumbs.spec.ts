import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Breadcrumbs } from "./breadcrumbs";

@Component({
  imports: [Breadcrumbs],
  template: `
    <bzk-breadcrumbs>
      <a bzk-breadcrumb-entry href="/">Home</a>
      <a bzk-breadcrumb-entry href="/list">Pricing</a>
      <span bzk-breadcrumb-entry>Detail</span>
    </bzk-breadcrumbs>
  `,
})
class TestHost {}

describe("Breadcrumbs", () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it("should create", () => {
    const breadcrumbs = fixture.nativeElement.querySelector("bzk-breadcrumbs");
    expect(breadcrumbs).toBeTruthy();
  });

  it("should project breadcrumb entries", () => {
    const entries = fixture.nativeElement.querySelectorAll(
      "[bzk-breadcrumb-entry]",
    );
    expect(entries.length).toBe(3);
  });

  it("should render link entries as anchors", () => {
    const links = fixture.nativeElement.querySelectorAll(
      "a[bzk-breadcrumb-entry]",
    );
    expect(links.length).toBe(2);
    expect(links[0].textContent?.trim()).toBe("Home");
    expect(links[1].textContent?.trim()).toBe("Pricing");
  });

  it("should render the last entry as a span", () => {
    const span = fixture.nativeElement.querySelector(
      "span[bzk-breadcrumb-entry]",
    );
    expect(span).toBeTruthy();
    expect(span.textContent?.trim()).toBe("Detail");
  });
});
