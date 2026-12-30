# @dotenv-run/core

## 1.3.10

### Patch Changes

- 5013c95: Normalize paths and stop at the filesystem root in `getPathsDownTo` so trailing slashes, relative `cwd`, or non-matching roots on Windows do not walk past `root` or loop indefinitely.

## 1.3.9

### Patch Changes

- d8322de: Fix `root` handling when the working directory name starts with `..` (e.g. `..app`), which skipped its env files.

## 1.3.8

### Patch Changes

- feat(core): add turbo.jsonc to the root files

## 1.3.7

### Patch Changes

- release: upgrade to ngx-version 19.2.0 to fix extract isue

## 1.3.6

### Patch Changes

- chore: use pnpm workspace protocol for dependencies

## 1.3.4

### Patch Changes

- docs: updates packages' README files

## 1.3.3

### Patch Changes

- fix(cli): fix unsecure mode alias

## 1.3.2

### Patch Changes

- feat(angular): add unsecure mode option

## 1.3.1

### Patch Changes

- feat: add secure mode to debug info

## 1.3.0

### Minor Changes

- refactor and docs initialization

## 1.2.3

### Patch Changes

- feat(core): support sub-module level turbo.json

## 1.2.2

### Patch Changes

- fix(core): filter out undefined env values

## 1.2.1

### Patch Changes

- refactor(esbuild): usde esbuild define option

## 1.2.0

### Minor Changes

- f63ecac: feat: add esbuild plugin

## 1.1.0

### Minor Changes

- af82054: feat: add cjs format and doc

## 1.0.0

### Major Changes

- feat: add bundler plugins

## 0.5.0

### Minor Changes

- 5efdd8f: add environment option

## 0.4.1

### Patch Changes

- fix(cli): fallback root workspace to package.json path

## 0.4.0

### Minor Changes

- 98967ed: feat(cli): search for monorepo tools configuration file

## 0.3.0

### Minor Changes

- feat(cli): search for root workspace

## 0.2.0

### Minor Changes

- 3551e4d: @dotenv-run/cli a cli to load command line and .env environment variables with monorepo support
