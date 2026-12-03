# Testing `bazik` Changes in a Consumer App

This guide explains how to use `npm link` against the built `dist/libs/bazik` output to try out unreleased library changes inside another Angular application before publishing a new version.

## Overview

`bazik` is distributed as the ng-packagr build output in `dist/libs/bazik`, not the source tree. When linking, you always point npm at the **built** package, never at `libs/bazik` itself — the source is not a valid npm package (no compiled FESM bundles, no flattened `package.json`).

The flow is:

1. Build the library → produces a publishable package in `dist/libs/bazik`.
2. `npm link` from that built folder → registers `bazik` in your global npm prefix.
3. `npm link bazik` from the consumer app → swaps its `node_modules/bazik` for a symlink to the global registration.
4. Rebuild the library on each change (or run a watch build) so the symlinked output stays in sync.

## Step-by-step

### 1. Build the library

```bash
# from the bazik repo root
npx ng build bazik
```

For an iterative workflow, run it in watch mode so every source change rebuilds the dist folder automatically:

```bash
npx ng build bazik --watch --configuration=development
```

### 2. Register the link from the built output

```bash
cd dist/libs/bazik
npm link
```

This creates a global symlink named after the package (`bazik`, as defined by `libs/bazik/package.json`).

### 3. Link from your consumer app

In the **consumer** app's root (where its `package.json` lives):

```bash
npm link bazik
```

`node_modules/bazik` in that app is now a symlink to `dist/libs/bazik` in this repo. Imports like `import { Tabs } from 'bazik/tabs` resolve through the linked package.

### 4. Restart the consumer dev server

Most bundlers cache resolved module paths. After the first link (or after deleting/recreating the symlink), restart `ng serve` (or your equivalent dev command) so it picks up the new resolution.

## Avoiding Angular's "two copies" trap

Angular fails at runtime — typically with `NullInjectorError` or "Two different instances of the same dependency injection token" — when the consumer app and the linked library resolve `@angular/core` (and friends) to **different** `node_modules` folders. Symlinks make this very easy to trip into.

Two ways to fix it:

### Option A — preserve symlinks (recommended)

Tell the consumer's Angular build to keep the symlink in place when resolving modules, so it always walks up through the consumer's `node_modules`:

```json
// angular.json of the consumer app, under the build target options
"preserveSymlinks": true
```

This is the simplest fix and works for almost every case.

### Option B — point the linked package at the consumer's Angular

When `preserveSymlinks` isn't an option, link Angular itself from the consumer into `dist/libs/bazik`:

```bash
cd <consumer-app>/node_modules/@angular/core && npm link
cd <consumer-app>/node_modules/@angular/common && npm link
# … repeat for any other @angular/* peer
cd <bazik>/dist/libs/bazik
npm link @angular/core @angular/common
```

Tedious — prefer Option A whenever possible.

## Cleaning up

When you're done testing:

```bash
# in the consumer app
npm unlink bazik --no-save     # remove the symlink, keep package.json untouched
npm install                      # restore the real published version

# in this repo
cd dist/libs/bazik
npm unlink                       # remove the global registration
```

If you accidentally let `npm install` rewrite `package.json` to point at the local path (`file:…`), reset it from git before committing.

## When `npm link` isn't enough

`npm link` is great for inner-loop development but it bypasses everything that happens at install time (peer-dep validation, lifecycle scripts, install ordering). For a higher-fidelity smoke test before publishing, build a tarball and install it as a real dependency:

```bash
# in this repo
npx ng build bazik
cd dist/libs/bazik
npm pack
# → produces bazik-<version>.tgz

# in the consumer app
npm install /absolute/path/to/bazik-<version>.tgz
```

This installs `bazik` exactly as a downstream consumer would, with full peer-dependency resolution and no symlink quirks. It's the closest local approximation to a real release.
