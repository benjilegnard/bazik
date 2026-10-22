# bazik/core

Secondary entry point of `bazik`. It can be used by importing from `bazik/core`.

Holds framework-agnostic shared primitives for the design system and its
consumers — currently the `LANGS` list of supported language codes and the
derived `LangType`, with room for other cross-cutting constants. It is
intentionally dependency-free (no Angular, no components) so it can be imported
from eagerly-loaded code without pulling in any component bundle.

```typescript
import { LANGS, type LangType } from "bazik/core";
```
