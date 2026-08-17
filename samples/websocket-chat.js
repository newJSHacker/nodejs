import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: true } });

app.get('/', (_req, res) => {
  res.type('html').send(`
    <html>
      <body style="font-family:sans-serif;background:#08120c;color:#e8f5d8;padding:24px">
        <h1>Local chat sample</h1>
        <input id="box" placeholder="message" />
        <pre id="log"></pre>
        <script src="/socket.io/socket.io.js"></script>
        <script>
          const socket = io();
          const log = document.getElementById('log');
          socket.on('chat', (msg) => { log.textContent += msg + '\\n'; });
          document.getElementById('box').addEventListener('keydown', (event) => {
            if (event.key === 'Enter') socket.emit('chat', event.target.value);
          });
        </script>
      </body>
    </html>
  `);
});

io.on('connection', (socket) => {
  socket.on('chat', (text) => io.emit('chat', String(text).slice(0, 200)));
});

httpServer.listen(4181, () => {
  console.log('Chat sample http://127.0.0.1:4181');
});
