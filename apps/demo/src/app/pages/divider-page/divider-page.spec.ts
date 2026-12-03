import { TestBed } from "@angular/core/testing";
import { DividerPage } from "./divider-page";

describe("DividerPage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DividerPage],
    }).compileComponents();
  });

  it("renders horizontal and vertical demo sections", async () => {
    const fixture = TestBed.createComponent(DividerPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("h2")?.textContent).toContain("Divider");
    const dividers = compiled.querySelectorAll("bzk-divider");
    expect(dividers.length).toBe(2);
    expect(dividers[0].getAttribute("direction")).toBe("horizontal");
    expect(dividers[1].getAttribute("direction")).toBe("vertical");
  });
});
