import { TestBed } from "@angular/core/testing";
import { provideTransloco } from "@jsverse/transloco";
import { provideTranslocoMessageformat } from "@jsverse/transloco-messageformat";
import { LANGS } from "bazik/core";
import { TablePage } from "./table-page";

describe("TablePage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablePage],
      providers: [
        provideTransloco({
          config: {
            availableLangs: [...LANGS],
            defaultLang: "de-DE",
            reRenderOnLangChange: true,
          },
        }),
        provideTranslocoMessageformat({ locales: [...LANGS] }),
      ],
    }).compileComponents();
  });

  it("renders the page heading and an bzk-data-table element", async () => {
    const fixture = TestBed.createComponent(TablePage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("h2")?.textContent).toContain("Table");
    expect(compiled.querySelector("bzk-data-table")).toBeTruthy();
  });
});
