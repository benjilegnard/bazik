import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MapIndicator } from "./map-indicator";

describe("MapIndicator", () => {
  let component: MapIndicator;
  let fixture: ComponentFixture<MapIndicator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapIndicator],
    }).compileComponents();

    fixture = TestBed.createComponent(MapIndicator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
