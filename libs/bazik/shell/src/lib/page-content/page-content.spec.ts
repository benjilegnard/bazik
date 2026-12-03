import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PageContent } from "./page-content";

@Component({
  imports: [PageContent],
  template: `
    <bzk-page-content>
      <p class="child">First child</p>
      <p class="child">Second child</p>
    </bzk-page-content>
  `,
})
class TestHost {}

describe("PageContent", () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it("should create", () => {
    const host = fixture.nativeElement.querySelector("bzk-page-content");
    expect(host).toBeTruthy();
  });

  it("should project its children", () => {
    const children = fixture.nativeElement.querySelectorAll(
      "bzk-page-content .child",
    );
    expect(children.length).toBe(2);
  });
});
