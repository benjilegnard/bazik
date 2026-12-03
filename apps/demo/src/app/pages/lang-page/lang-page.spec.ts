import { TestBed } from "@angular/core/testing";
import { provideTransloco } from "@jsverse/transloco";
import { LANGS } from "bazik/core";
import { LangPage } from "./lang-page";

describe("LangPage", () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LangPage],
      providers: [
        // LangSelector ships its own `bzkLang` scope; the page test only needs
        // the root Transloco engine.
        provideTransloco({
          config: {
            availableLangs: [...LANGS],
            defaultLang: "en-GB",
            reRenderOnLangChange: true,
          },
        }),
      ],
    }).compileComponents();
  });

  it("renders the page heading", async () => {
    const fixture = TestBed.createComponent(LangPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector("h2")?.textContent).toContain("LangSelector");
  });

  it("renders a selector for each demo section", async () => {
    const fixture = TestBed.createComponent(LangPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll("bzk-lang-selector").length).toBe(3);
  });

  it("hides the emitted-value hint until a language change occurs", async () => {
    const fixture = TestBed.createComponent(LangPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector(".hint")).toBeNull();
  });
});
