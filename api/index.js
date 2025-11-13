import createServer from '../backend/src/setup.js';

let server;

export default async function handler(req, res) {
  if (!server) {
    const app = await createServer();
    server = app;
  }
  return server(req, res);
}
