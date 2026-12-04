import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 3000);

const app = await createApp();
await app.listen(port);
console.log(`MonarFlow API listening on http://localhost:${port}/v1`);
