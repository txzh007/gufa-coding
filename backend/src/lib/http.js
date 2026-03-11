import { URL } from 'node:url';

export function json(res, statusCode, data) {
  res.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

export async function readJson(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  if (chunks.length === 0) {
    return {};
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function notFound(res, message = 'Not Found') {
  return json(res, 404, { message });
}

export function badRequest(res, message) {
  return json(res, 400, { message });
}

export function methodNotAllowed(res) {
  return json(res, 405, { message: 'Method Not Allowed' });
}

export function parseRequestUrl(req) {
  return new URL(req.url, 'http://localhost');
}
