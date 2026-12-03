import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Component, signal } from "@angular/core";
import {
  getTranslocoTestingModule,
  translocoTestingProviders,
} from "../../../testing/transloco-testing";
import { TablePagination } from "./table-pagination";

@Component({
  imports: [TablePagination],
  template: `
    <bzk-table-pagination
      [currentPage]="currentPage()"
      [totalPages]="totalPages()"
      [totalElements]="totalElements()"
      [pageSize]="pageSize()"
      (pageChange)="onPageChange($event)"
      (pageSizeChange)="onPageSizeChange($event)"
    />
  `,
})
class TestHost {
  currentPage = signal(0);
  totalPages = signal(5);
  totalElements = signal(100);
  pageSize = signal(20);
  lastPageChange: number | null = null;
  lastPageSizeChange: number | null = null;

  onPageChange(page: number) {
    this.lastPageChange = page;
  }

  onPageSizeChange(size: number) {
    this.lastPageSizeChange = size;
  }
}

describe("TablePagination", () => {
  let fixture: ComponentFixture<TestHost>;
  let host: TestHost;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost, getTranslocoTestingModule()],
      providers: [...translocoTestingProviders],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    const pagination = fixture.debugElement.children[0].componentInstance;
    expect(pagination).toBeTruthy();
  });

  it("should display page indicator", () => {
    const indicator: HTMLElement =
      fixture.nativeElement.querySelector(".page-indicator");
    expect(indicator.textContent).toContain("Page 1 of 5");
  });

  it("should disable previous buttons on first page", () => {
    const buttons: NodeListOf<HTMLButtonElement> =
      fixture.nativeElement.querySelectorAll(".nav-button");
    expect(buttons[0].disabled).toBe(true);
    expect(buttons[1].disabled).toBe(true);
  });

  it("should enable next buttons when not on last page", () => {
    const buttons: NodeListOf<HTMLButtonElement> =
      fixture.nativeElement.querySelectorAll(".nav-button");
    expect(buttons[2].disabled).toBe(false);
    expect(buttons[3].disabled).toBe(false);
  });

  it("should emit pageChange on next button click", () => {
    const buttons: NodeListOf<HTMLButtonElement> =
      fixture.nativeElement.querySelectorAll(".nav-button");
    buttons[2].click(); // next page
    expect(host.lastPageChange).toBe(1);
  });

  it("should emit pageChange on last-page button click", () => {
    const buttons: NodeListOf<HTMLButtonElement> =
      fixture.nativeElement.querySelectorAll(".nav-button");
    buttons[3].click(); // last page
    expect(host.lastPageChange).toBe(4);
  });

  it("should disable next buttons on last page", () => {
    host.currentPage.set(4);
    fixture.detectChanges();

    const buttons: NodeListOf<HTMLButtonElement> =
      fixture.nativeElement.querySelectorAll(".nav-button");
    expect(buttons[2].disabled).toBe(true);
    expect(buttons[3].disabled).toBe(true);
  });

  it("should enable previous buttons when not on first page", () => {
    host.currentPage.set(2);
    fixture.detectChanges();

    const buttons: NodeListOf<HTMLButtonElement> =
      fixture.nativeElement.querySelectorAll(".nav-button");
    expect(buttons[0].disabled).toBe(false);
    expect(buttons[1].disabled).toBe(false);
  });

  it("should emit pageSizeChange when selecting new page size", () => {
    const select: HTMLSelectElement =
      fixture.nativeElement.querySelector("select");
    select.value = "50";
    select.dispatchEvent(new Event("change"));
    expect(host.lastPageSizeChange).toBe(50);
  });
});
