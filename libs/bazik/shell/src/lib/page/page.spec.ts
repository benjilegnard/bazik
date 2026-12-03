import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { Page } from "./page";

describe("Page", () => {
  let fixture: ComponentFixture<Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Page],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Page);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should render the title input", () => {
    fixture.componentRef.setInput("title", "Hello");
    fixture.detectChanges();

    const heading = fixture.nativeElement.querySelector("bzk-page-header h1");
    expect(heading?.textContent?.trim()).toBe("Hello");
  });
});

@Component({
  imports: [Page],
  template: `
    <bzk-page [backArrow]="false" title="With actions">
      <nav class="crumbs" bzk-page-breadcrumbs>crumbs</nav>
      <ng-container bzk-page-actions>
        <button class="action" type="button">Create</button>
      </ng-container>
      <p class="body">Body</p>
    </bzk-page>
  `,
})
class TestHost {}

describe("Page projection", () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it("should forward bzk-page-actions content into the header actions slot", () => {
    const action = fixture.nativeElement.querySelector(
      "bzk-page-header .page-header-actions .action",
    );
    expect(action).toBeTruthy();
  });

  it("should project bzk-page-breadcrumbs content into the header", () => {
    const crumbs = fixture.nativeElement.querySelector(
      "bzk-page-header .crumbs",
    );
    expect(crumbs).toBeTruthy();
  });

  it("should project body content into bzk-page-content", () => {
    const body = fixture.nativeElement.querySelector("bzk-page-content .body");
    expect(body).toBeTruthy();
  });
});
