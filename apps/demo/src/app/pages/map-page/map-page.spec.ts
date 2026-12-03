import { TestBed } from "@angular/core/testing";
import { MapPage } from "./map-page";

describe("MapPage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapPage],
    }).compileComponents();
  });

  it("renders the page heading and an bzk-map element", async () => {
    const fixture = TestBed.createComponent(MapPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("h2")?.textContent).toContain("Map");
    expect(compiled.querySelector("bzk-map")).toBeTruthy();
  });
});
