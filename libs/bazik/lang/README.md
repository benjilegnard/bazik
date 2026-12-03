# bazik/lang

Secondary entry point of `bazik`. It can be used by importing from `bazik/lang`.

Provides `bzk-lang-selector`, a Transloco-driven language picker. Selecting a
language calls `TranslocoService.setActiveLang`, optionally persists the choice
to `localStorage` (via the `storageKey` input), and emits `langChange`.

```typescript
import { LangSelector } from "bazik/lang";
```

```html
<bzk-lang-selector storageKey="BZK_ASSET_LANG" (langChange)="onLangChange($event)" />
```

Requires Transloco to be provided in the consuming application
(`provideTransloco(...)`). The component ships its own `bzkLang` translation
scope, so the label is translated out of the box — no app-level keys needed.
