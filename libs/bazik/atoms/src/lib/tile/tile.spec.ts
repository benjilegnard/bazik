import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";

import { Tile } from "./tile";

@Component({
  imports: [Tile],
  template: `<div bzk-tile>Tile content</div>`,
})
class TestHost {}

describe("Tile", () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  });

  it("should project its content", () => {
    const tile: HTMLElement = fixture.nativeElement.querySelector("[bzk-tile]");
    expect(tile).toBeTruthy();
    expect(tile.textContent?.trim()).toBe("Tile content");
  });
});
