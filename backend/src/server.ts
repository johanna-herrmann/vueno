import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createApp } from './app';
import { attachPush } from './push';

const port=Number(process.env.VUENO_PORT ?? 9001);
const host=process.env.VUENO_HOST ?? '0.0.0.0';

const staticDirectoryCandidates = [
  path.resolve(__dirname, '../static'),
  path.resolve(__dirname, 'static'),
];
const builtStaticDirectory = staticDirectoryCandidates.find(directory =>
  ['index.html', 'invitation.html'].every(fileName => fs.existsSync(path.join(directory, fileName))),
);
const staticDirectory = builtStaticDirectory ?? staticDirectoryCandidates[0];

const server=http.createServer(createApp(undefined, staticDirectory));
attachPush(server);
// noinspection HttpUrlsUsage local
server.listen(port,host,()=>console.log(`Vueno Node backend listening on http://${host}:${port}`));
