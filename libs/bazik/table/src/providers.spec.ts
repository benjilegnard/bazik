import { LANGS } from "bazik/core";
import { loader } from "./providers";

describe("bzkTable transloco loader", () => {
  it.each([...LANGS])("resolves a defined translation for %s", async (lang) => {
    const load = loader[lang];
    expect(load).toBeDefined();

    const translation = await load();
    expect(translation).toBeDefined();
  });
});
