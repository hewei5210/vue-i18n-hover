# AGENTS.md

## Cursor Cloud specific instructions

This is a VS Code extension (`vue-i18n-hover`) — a single-file JS extension with no build step. There are no backend services or databases.

### Quick reference

| Task | Command |
|------|---------|
| Install deps | `yarn install` |
| Lint | `npx eslint . --ignore-pattern '.vscode-test/'` |
| Test | `xvfb-run npx vscode-test` |
| Package VSIX | `npx @vscode/vsce package --no-dependencies` |

### Important notes

- **Node.js 20.x** is required (`@types/node` specifies `20.x`). Use `nvm use 20` if the default version differs.
- **Yarn** is the package manager (`.yarnrc` and `yarn.lock` are present).
- Tests require **Xvfb** because `@vscode/test-electron` launches Electron. Always run tests with `xvfb-run`.
- D-Bus errors in test output (e.g. `Failed to connect to the bus`) are harmless in headless environments and can be ignored.
- The extension has no compilation/build step — `extension.js` is loaded directly by VS Code.

### ESLint + .vscode-test OOM workaround

The `eslint.config.mjs` does not exclude `.vscode-test/`. After running tests, `@vscode/test-electron` downloads a full VS Code installation into `.vscode-test/`, causing `eslint .` to scan ~214 MB of JS files and OOM.

**Workaround — run lint and test separately:**

```bash
npx eslint . --ignore-pattern '.vscode-test/'   # lint
xvfb-run npx vscode-test                         # test (skips pretest/lint)
```

Do **not** use `yarn test` after the first test run, because `pretest` calls `yarn lint` which will OOM. Either delete `.vscode-test/` first or use the commands above.
