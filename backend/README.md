# Vueno Node backend

TypeScript/Express replacement backend with the same REST routes and SockJS/STOMP push destination used by the Vue application.

## Run

```sh
cd backend
npm install
npm run dev
```

The server listens on `0.0.0.0:9001` by default. Set `VUENO_PORT` and `VUENO_HOST` to override them. It uses the repository's `./data/games` directory for JSON game files and `./data/tokens` for token files. Override the data root with `VUENO_DATA_PATH`, or set `VUENO_GAMES_PATH` and `VUENO_TOKENS_DIRECTORY` separately.

Pass the public domain without a scheme or path during the root project build, for example `cd .. && npm run build vueno.example.com`. The build writes absolute `https://` Open Graph image URLs into the generated `index.html` and `invitation.html`. Starting the built backend then only requires `npm start`.

Express serves the generated frontend from `backend/static` or `backend/dist/static`, depending on which packaged directory contains the built HTML files. Both directories are ignored by Git.

`VUENO_FEATURE_TOKENIZED_GAME_CREATE=on` enables the same 11-character dot-separated token scheme. Token files contain bcrypt hashes, named after the first token segment.

The Java backend remains in the repository and uses the same default port, so run only one backend at a time. Existing Java-serialized saves are not read; Node saves JSON files. The REST surface and `/api/ws` SockJS/STOMP endpoint match the existing Vue client.

## Build and tests

Run these commands from the repository root:

```sh
npm test
npm run build vueno.example.com
npm run start
```
