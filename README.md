# `react/compiler-runtime` bundles a second React when `react` is `import: false`

Minimal reproduction for [`@module-federation/vite`](https://github.com/module-federation/vite).

```sh
npm install
npm start
```

Open http://localhost:5302/. Expected: `mounted`. Actual:
`Uncaught TypeError: Cannot read properties of null (reading 'useMemoCache')`.

`FALLBACK=1 npm start` builds the same remote without `import: false`, and it renders `mounted`.

`src/Remote.js` is what React Compiler emits for a one-element component, written by hand, so no compiler is involved.
The host uses `@module-federation/runtime` without the plugin and shares its own `react` and `react-dom`.
