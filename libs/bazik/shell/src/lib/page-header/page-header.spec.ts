import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { PageHeader } from "./page-header";

describe("PageHeader", () => {
  let fixture: ComponentFixture<PageHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PageHeader);
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should not show back arrow by default", () => {
    const backLink = fixture.nativeElement.querySelector(".back-link");
    expect(backLink).toBeNull();
  });

  it("should show back arrow when withBackArrow is true", () => {
    fixture.componentRef.setInput("withBackArrow", true);
    fixture.detectChanges();

    const backLink = fixture.nativeElement.querySelector(".back-link");
    expect(backLink).toBeTruthy();
  });

  it("should render back arrow icon when withBackArrow is true", () => {
    fixture.componentRef.setInput("withBackArrow", true);
    fixture.detectChanges();

    const icon = fixture.nativeElement.querySelector(".back-link bzk-icon");
    expect(icon).toBeTruthy();
  });

  it("should use routerLink on back arrow", () => {
    fixture.componentRef.setInput("withBackArrow", true);
    fixture.detectChanges();

    const backLink = fixture.nativeElement.querySelector(".back-link");
    expect(backLink.getAttribute("href")).toBeTruthy();
  });
});

@Component({
  imports: [PageHeader],
  template: `
    <bzk-page-header>
      <h1>Title</h1>
      <button class="action" bzk-header-actions type="button">Action</button>
    </bzk-page-header>
  `,
})
class TestHost {}

describe("PageHeader actions slot", () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it("should project actions into the actions slot", () => {
    const action = fixture.nativeElement.querySelector(
      ".page-header-actions .action",
    );
    expect(action).toBeTruthy();
  });
});
