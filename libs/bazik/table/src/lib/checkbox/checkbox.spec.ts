import { ComponentFixture, TestBed } from "@angular/core/testing";
import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  let component: Checkbox;
  let fixture: ComponentFixture<Checkbox>;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Checkbox],
    }).compileComponents();

    fixture = TestBed.createComponent(Checkbox);
    component = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector("input[type='checkbox']");
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should default to unchecked", () => {
    expect(component.state()).toBe("unchecked");
    expect(input.checked).toBe(false);
  });

  it("should toggle to checked on click", () => {
    input.click();
    fixture.detectChanges();
    expect(component.state()).toBe("checked");
    expect(input.checked).toBe(true);
  });

  it("should toggle back to unchecked on second click", () => {
    input.click();
    input.click();
    fixture.detectChanges();
    expect(component.state()).toBe("unchecked");
    expect(input.checked).toBe(false);
  });

  it("should reflect checked state programmatically", () => {
    component.state.set("checked");
    fixture.detectChanges();
    expect(input.checked).toBe(true);
  });

  it("should reflect indeterminate for undetermined state", () => {
    component.state.set("undetermined");
    fixture.detectChanges();
    expect(input.indeterminate).toBe(true);
  });

  it("should reflect disabled state", () => {
    component.state.set("disabled");
    fixture.detectChanges();
    expect(input.disabled).toBe(true);
  });

  it("should not toggle when disabled", () => {
    component.state.set("disabled");
    fixture.detectChanges();
    component.toggle();
    expect(component.state()).toBe("disabled");
  });
});
