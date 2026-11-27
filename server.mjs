import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 3000);

createServer((request, response) => {
  switch (request.url) {
    case '/':
      return response.end('Hello from a Docker image on SakooCloud!\n');
    case '/healthz':
      return response.end('ok\n');
    default:
      response.writeHead(404);
      return response.end('Not found\n');
  }
}).listen(port, '0.0.0.0', () => {
  console.log(`Listening on port ${port}`);
});
