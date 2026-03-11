import http from 'node:http';
import { handleApi } from './routes/api.js';
import { json } from './lib/http.js';

const port = Number(process.env.PORT || 3010);

const server = http.createServer(async (req, res) => {
  try {
    await handleApi(req, res);
  } catch (error) {
    json(res, 500, {
      message: 'Internal Server Error',
      error: error instanceof Error ? error.message : String(error)
    });
  }
});

server.listen(port, () => {
  console.log(`gufa-coding backend listening on http://localhost:${port}`);
});
