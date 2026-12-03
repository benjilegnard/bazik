import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Component, signal } from "@angular/core";
import {
  getTranslocoTestingModule,
  translocoTestingProviders,
} from "../../../../testing/transloco-testing";
import type { SortDirection } from "../sort";
import { TableSortButton } from "./table-sort-button";

@Component({
  imports: [TableSortButton],
  template: `
    <bzk-table-sort-button
      [state]="state()"
      (sortChange)="onSortChange($event)"
    />
  `,
})
class TestHost {
  state = signal<SortDirection>("unset");
  lastChange: SortDirection | null = null;

  onSortChange(direction: SortDirection) {
    this.lastChange = direction;
  }
}

describe("TableSortButton", () => {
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

  const button = (): HTMLButtonElement =>
    fixture.nativeElement.querySelector(".sort-button");

  const icon = (): HTMLElement | null =>
    fixture.nativeElement.querySelector(".material-symbols-rounded");

  it("should create", () => {
    expect(button()).toBeTruthy();
  });

  it("should render the arrow_downward_alt glyph", () => {
    expect(icon()?.textContent?.trim()).toBe("arrow_downward_alt");
  });

  it("should hide the glyph (unset class) when state is unset", () => {
    expect(button().classList.contains("unset")).toBe(true);
    expect(button().classList.contains("asc")).toBe(false);
    expect(button().classList.contains("desc")).toBe(false);
  });

  it("should add the asc class when state is asc", () => {
    host.state.set("asc");
    fixture.detectChanges();
    expect(button().classList.contains("asc")).toBe(true);
    expect(button().classList.contains("unset")).toBe(false);
  });

  it("should add the desc class when state is desc", () => {
    host.state.set("desc");
    fixture.detectChanges();
    expect(button().classList.contains("desc")).toBe(true);
    expect(button().classList.contains("unset")).toBe(false);
  });

  it("should cycle unset → asc on click", () => {
    button().click();
    expect(host.lastChange).toBe("asc");
  });

  it("should cycle asc → desc on click", () => {
    host.state.set("asc");
    fixture.detectChanges();
    button().click();
    expect(host.lastChange).toBe("desc");
  });

  it("should cycle desc → unset on click", () => {
    host.state.set("desc");
    fixture.detectChanges();
    button().click();
    expect(host.lastChange).toBe("unset");
  });
});
