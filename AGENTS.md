# AGENTS.md

Operating notes for AI coding agents (Claude Code, Codex, Cursor, Copilot and others) working in this repository. Everything here is derived from the files in the tree, so trust it over guesses and update it when the facts change.

## What this repository is

A copy of [vasturiano/d3-octree](https://github.com/vasturiano/d3-octree): a JavaScript ES module (`d3-octree` 1.1.0) that indexes 3D points in an octree for nearest-neighbour, radius and collision queries. It is the 3D analogue of d3-quadtree.

- Source: https://github.com/nirholas/-w-.---
- Primary language: JavaScript (ES modules, no runtime dependencies)
- License: see the `LICENSE` file. It differs from the upstream project's license; do not change it.
- There is no live site. The former Vercel homepage is disabled, so do not link to it.

## Layout

- `src/octree.js`: the `octree()` constructor; `src/index.js` exports it.
- `src/add.js`, `remove.js`, `cover.js`, `extent.js`, `data.js`, `size.js`, `root.js`: mutation and inspection methods.
- `src/find.js`, `src/findAll.js`: `find` (nearest point) and `findAllWithinRadius`.
- `src/visit.js`, `src/visitAfter.js`: pre-order and post-order traversal.
- `src/x.js`, `y.js`, `z.js`: coordinate accessors; `src/octant.js` is the node constructor.
- `test/*-test.js`: mocha tests, one file per method. `test/benchmark.js` is a manual benchmark, not part of the suite.
- `rollup.config.js`: builds `dist/d3-octree.js` and `dist/d3-octree.min.js` (UMD, global `d3`). `dist/` is gitignored.

## Commands

| Task | Command |
|---|---|
| install (also runs `prepare`: tests, lint, rollup build) | `yarn install` |
| test and lint | `yarn test` (`mocha 'test/**/*-test.js' && eslint src test`) |
| build bundles | `npx rollup -c` |

Needs Node 20.10 or later (rollup.config.js uses the `with { type: 'json' }` import attribute). ESLint is configured for `ecmaVersion` 8, so keep `src/` and `test/` free of newer syntax.

## Conventions

- Public API changes need a matching test in `test/` and an update to the API Reference in `README.md`.
- Points must not be mutated while in the tree; the docs say remove and re-add instead. Do not add code that assumes otherwise.
- Keep the upstream attribution in `README.md`.
- Do not leave TODO comments, stub functions, placeholder data or commented-out code behind.
- Small, focused commits with a subject line that describes the change.

## Where to raise things

- Bugs and feature requests: https://github.com/nirholas/-w-.---/issues
- Upstream library issues: https://github.com/vasturiano/d3-octree/issues
- Security issues: follow `SECURITY.md`, never a public issue.
