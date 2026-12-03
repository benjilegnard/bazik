# BAZIK

Angular component library published as `bazik`, with secondary entry points for each module.

## Why this library ?

`bazik` provides simple, standalone Angular components. It has no dependency on a design system library: it ships its own design tokens (`--bzk-*` CSS custom properties) and its own base components (icon, button, tile).

## Folder structure

```
bazik/
├── apps/
│   └── demo/                  # Angular demo app — showcases components with routing
├── libs/
│   └── bazik/                  # Publishable Angular library (bazik)
│       ├── src/                # Primary entry point (should not be used)
│       ├── styles/             # Design tokens (tokens.css), shipped as a package asset
│       ├── atoms/              # Secondary entry point: bazik/atoms
│       ├── icons/              # Secondary entry point: bazik/icons
│       ├── menu/               # Secondary entry point: bazik/menu
│       ├── tabs/               # Secondary entry point: bazik/tabs
│       ├── table/              # Secondary entry point: bazik/table
│       ├── map/                # Secondary entry point: bazik/map
│       └── .storybook/         # Storybook configuration
├── docs/                      # Guides for contributors
├── angular.json               # Angular CLI workspace configuration
├── tsconfig.json              # Shared TypeScript config & path aliases
└── package.json
```

## Prerequisites

- Node.js >= 24
- npm >= 11

## Installation

To install the lib in your project :

```bash
pnpm install bazik
```

Then load the design tokens and the fonts, see [Styles and fonts](#styles-and-fonts).

or

To install the lib locally for development :

```bash
git clone https://github.com/benjilegnard/bazik.git
cd bazik
pnpm install
```

## Running the demo app

The demo app is an Angular application with a sidebar and routed pages for each component.

```bash
npx ng serve demo
```

Open <http://localhost:4200>

## Running Storybook

The documentation is available in storybook with live editable examples.

```bash
npx ng run bazik:storybook
```

Open <http://localhost:4400>

To build a static version:

```bash
npx ng run bazik:build-storybook
```

Output: `dist/storybook/bazik/`

## Building the library

```bash
npx ng build bazik
```

Output: `dist/libs/bazik/`

The build includes all secondary entry points. Consumers import them as:

```typescript
import { TabButton, TabGroup } from "bazik/tabs";
import { Table } from "bazik/table";
import { Map } from "bazik/map";
```

## Styles and fonts

Components use the `--bzk-*` design tokens. Load the tokens file once in the global styles of the consuming app, for example in `angular.json`:

```json
"styles": ["node_modules/bazik/styles/tokens.css", "src/styles.scss"]
```

To theme the components, override the `--bzk-*` custom properties after this file.

The components also need these fonts, which the library does not load:

- [Inter](https://fonts.google.com/specimen/Inter), the default text font (`--bzk-font-family-sans`);
- [Material Symbols Rounded](https://fonts.google.com/icons), used by `bzk-icon`.

See `apps/demo/src/index.html` for an example with Google Fonts.

`bazik/map` also needs `mapbox-gl` (optional dependency) and its stylesheet `node_modules/mapbox-gl/dist/mapbox-gl.css`.

## Peer dependencies

Some modules (`bazik/table`, `bazik/lang`) are localized with Transloco and uses ICU plurals, so consuming
apps must install and initialize both Transloco and its messageformat
transpiler:

```bash
npm i @jsverse/transloco @jsverse/transloco-messageformat
```

```typescript
provideTransloco({ config: { availableLangs: LANGS, defaultLang: 'en-GB' } }),
provideTranslocoMessageformat({ locales: LANGS }),
```

## Other commands

| Command             | Description                         |
| ------------------- | ----------------------------------- |
| `npx ng test bazik` | Run library unit tests              |
| `npx ng lint bazik` | Lint the library                    |
| `npx ng test`       | Run unit tests across every project |
| `npx ng lint`       | Lint every project                  |
| `npx ng build demo` | Build the demo app                  |

## Adding a new component

See [docs/adding-a-component.md](docs/adding-a-component.md) for a step-by-step guide.

## Test the `bazik` changes during development in your app.

See [docs/testing-in-your-app.md](/docs/testing-in-your-app.md) for a step-by-step guide.

## Working with coding agents

An [AGENTS.md](./AGENTS.md) file is set up in the repository. If you want to use a LLM to code, create a symbolic link to it:

```bash
ln -s AGENTS.md CLAUDE.md                       # claude code
ln -s AGENTS.md cursorrules.md                  # cursor
ln -s AGENTS.md .github/copilot-instructions.md # copilot
ln -s AGENTS.md guidelines.md                   # jetbrains IDEs / windsurf
ln -s AGENTS.md .instructions.md                # VSCode
```
