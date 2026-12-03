import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Loader } from "./loader";

describe("Loader", () => {
  let component: Loader;
  let fixture: ComponentFixture<Loader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loader],
    }).compileComponents();

    fixture = TestBed.createComponent(Loader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should not render label when input is undefined", () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".label")).toBeNull();
  });

  it("should render label when input is provided", () => {
    fixture.componentRef.setInput("label", "Loading...");
    fixture.detectChanges();
    const span = fixture.nativeElement.querySelector(".label");
    expect(span).not.toBeNull();
    expect(span.textContent.trim()).toBe("Loading...");
  });

  it("should apply sm class by default", () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.classList.contains("sm")).toBe(true);
  });

  it("should apply lg class when size is lg", () => {
    fixture.componentRef.setInput("size", "lg");
    fixture.detectChanges();
    expect(fixture.nativeElement.classList.contains("lg")).toBe(true);
  });
});
