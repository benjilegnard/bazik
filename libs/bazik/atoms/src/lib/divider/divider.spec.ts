import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Divider } from "./divider";

describe("Divider", () => {
  let component: Divider;
  let fixture: ComponentFixture<Divider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Divider],
    }).compileComponents();

    fixture = TestBed.createComponent(Divider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should apply horizontal class when direction is horizontal", () => {
    fixture.componentRef.setInput("direction", "horizontal");
    fixture.detectChanges();
    expect(fixture.nativeElement.classList.contains("horizontal")).toBe(true);
  });

  it("should apply vertical class when direction is vertical", () => {
    fixture.componentRef.setInput("direction", "vertical");
    fixture.detectChanges();
    expect(fixture.nativeElement.classList.contains("vertical")).toBe(true);
  });
});
