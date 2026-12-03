import { ComponentFixture, TestBed } from "@angular/core/testing";
import {
  TranslocoService,
  TranslocoTestingModule,
  TranslocoTestingOptions,
} from "@jsverse/transloco";

import enGB from "../../i18n/en-GB.json";
import enUS from "../../i18n/en-US.json";
import frFR from "../../i18n/fr-FR.json";
import { LANGS } from "bazik/core";
import { LangSelector } from "./lang-selector";

// Preload the real `bzkLang` scope translations so the scoped pipe resolves
// synchronously on the first `detectChanges()` (the component supplies the
// scope itself, but its loader is async).
function getTranslocoModule(options: TranslocoTestingOptions = {}) {
  return TranslocoTestingModule.forRoot({
    langs: {
      "bzkLang/fr-FR": frFR,
      "bzkLang/en-GB": enGB,
      "bzkLang/en-US": enUS,
    },
    translocoConfig: {
      availableLangs: [...LANGS],
      defaultLang: "fr-FR",
      reRenderOnLangChange: true,
    },
    preloadLangs: true,
    ...options,
  });
}

describe("LangSelector", () => {
  let component: LangSelector;
  let fixture: ComponentFixture<LangSelector>;
  let translocoService: TranslocoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LangSelector, getTranslocoModule()],
    }).compileComponents();

    fixture = TestBed.createComponent(LangSelector);
    component = fixture.componentInstance;
    translocoService = TestBed.inject(TranslocoService);
    translocoService.setActiveLang("fr-FR");
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display the language selector label", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const label = compiled.querySelector(".label");
    expect(label?.textContent).toContain("Choisissez votre langue");
  });

  it("should display the current language abbreviation", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger");
    expect(trigger?.textContent).toContain("FR");
  });

  it("should open dropdown menu when trigger is clicked", async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const dropdown = document.querySelector(".dropdown");
    expect(dropdown).toBeTruthy();
  });

  it("should display all available languages in dropdown", async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const options = document.querySelectorAll(".option");
    expect(options.length).toBe(7);

    const labels = Array.from(options).map((opt) => opt.textContent?.trim());
    expect(labels).toContain("English (GB)");
    expect(labels).toContain("English (US)");
    expect(labels).toContain("Français");
    expect(labels).toContain("Deutsch");
    expect(labels).toContain("Español");
    expect(labels).toContain("Italiano");
    expect(labels).toContain("Dutch");
  });

  it("should change language when an option is selected", async () => {
    const setActiveLangSpy = vi.spyOn(translocoService, "setActiveLang");

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const englishOption = Array.from(document.querySelectorAll(".option")).find(
      (opt) => opt.textContent?.trim() === "English (GB)",
    ) as HTMLButtonElement;

    englishOption.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(setActiveLangSpy).toHaveBeenCalledWith("en-GB");
  });

  it("should emit langChange when an option is selected", async () => {
    const langChangeSpy = vi.fn();
    component.langChange.subscribe(langChangeSpy);

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const englishOption = Array.from(document.querySelectorAll(".option")).find(
      (opt) => opt.textContent?.trim() === "English (GB)",
    ) as HTMLButtonElement;

    englishOption.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(langChangeSpy).toHaveBeenCalledWith("en-GB");
  });

  it("should persist the selection to localStorage when storageKey is set", async () => {
    fixture.componentRef.setInput("storageKey", "BZK_LANG");
    fixture.detectChanges();
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const englishOption = Array.from(document.querySelectorAll(".option")).find(
      (opt) => opt.textContent?.trim() === "English (GB)",
    ) as HTMLButtonElement;

    englishOption.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(setItemSpy).toHaveBeenCalledWith("BZK_LANG", "en-GB");
    setItemSpy.mockRestore();
  });

  it("should not touch localStorage when storageKey is unset", async () => {
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const englishOption = Array.from(document.querySelectorAll(".option")).find(
      (opt) => opt.textContent?.trim() === "English (GB)",
    ) as HTMLButtonElement;

    englishOption.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(setItemSpy).not.toHaveBeenCalled();
    setItemSpy.mockRestore();
  });

  it("should mark the current language as selected", async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const selectedOption = document.querySelector(".option.selected");
    expect(selectedOption?.textContent?.trim()).toBe("Français");
  });

  it("should display EN abbreviation after switching to en-US", async () => {
    translocoService.setActiveLang("en-US");
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger");
    expect(trigger?.textContent).toContain("EN");
  });

  it("should display EN abbreviation after switching to en-GB", async () => {
    translocoService.setActiveLang("en-GB");
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger");
    expect(trigger?.textContent).toContain("EN");
  });

  it("should hide the label when hideLabel is true", () => {
    fixture.componentRef.setInput("hideLabel", true);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const label = compiled.querySelector(".label");
    expect(label?.classList.contains("visually-hidden")).toBe(true);
  });

  it("should show the label by default", () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const label = compiled.querySelector(".label");
    expect(label?.classList.contains("visually-hidden")).toBe(false);
  });

  it("should apply reversed class when reversed input is true", () => {
    fixture.componentRef.setInput("reversed", true);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains("reversed")).toBe(true);
  });

  it("should not apply reversed class by default", () => {
    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains("reversed")).toBe(false);
  });

  it("should honour a custom languages list", async () => {
    fixture.componentRef.setInput("languages", [
      { code: "fr-FR", label: "Français" },
      { code: "en-GB", label: "English (GB)" },
    ]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const trigger = compiled.querySelector(".trigger") as HTMLButtonElement;

    trigger.click();
    await fixture.whenStable();
    fixture.detectChanges();

    const options = document.querySelectorAll(".option");
    expect(options.length).toBe(2);
  });
});
