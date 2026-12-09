# vueno frontend

Vue 3, TypeScript and Vite project. The Vue views are split into single-file components under `src/components`; the former global scripts are now bundled by Vite from `src/legacy/runtime.ts`; QR scanning is a TypeScript module in `src/legacy/qrScanner.ts`. The runtime keeps the existing shared game state intact while it is split into fully typed modules. Third-party browser libraries remain under `public/vendor`.

The interface supports German and English. The language switch is in the header, and the selection is saved in the browser.

## Development

```sh
cd frontend
npm install
npm run dev
```

Open <http://localhost:8080>. Vite forwards `/api` requests and WebSocket traffic to the backend at `http://localhost:9001` (Java or Node).

## Build and tests

```sh
npm run test
npm run typecheck
npm run build vueno.example.com
```

`npm run build <domain>` creates a production bundle with Vite, writes absolute Open Graph image URLs using the supplied public domain, and copies it into `../backend/static` and `../backend/dist/static`. The Express backend serves the generated files; no domain argument is needed when starting it.
