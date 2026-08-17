import 'dotenv/config';
import express from 'express';
import compression from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import chroma from 'chroma-js';
import dayjs from 'dayjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';
const distDir = join(__dirname, 'dist');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: true } });

app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    name: 'creative-web-offline',
    time: dayjs().format('YYYY-MM-DD HH:mm:ss'),
    offline: true,
  });
});

app.get('/api/palette', (req, res) => {
  const seed = String(req.query.seed || randomUUID());
  const hue = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
  const scale = chroma.scale(['#08120c', `hsl(${hue}, 90%, 58%)`, '#f4ff8a']).mode('lch').colors(6);
  res.json({ seed, hue, colors: scale });
});

app.get('/api/studio', (_req, res) => {
  res.json({
    demos: [
      { id: 'three', title: 'Orbital Field', href: '/pages/three.html' },
      { id: 'p5', title: 'Ink Drift', href: '/pages/p5.html' },
      { id: 'motion', title: 'Type Pulse', href: '/pages/motion.html' },
      { id: 'audio', title: 'Signal Desk', href: '/pages/audio.html' },
      { id: 'particles', title: 'Ember Swarm', href: '/pages/particles.html' },
      { id: 'generative', title: 'Noise Garden', href: '/pages/generative.html' },
      { id: 'physics', title: 'Soft Collision', href: '/pages/physics.html' },
    ],
  });
});

io.on('connection', (socket) => {
  socket.emit('studio:hello', { id: socket.id, at: Date.now() });
  socket.on('studio:ping', () => {
    socket.emit('studio:pong', { at: Date.now() });
  });
});

if (existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
      next();
      return;
    }
    res.sendFile(join(distDir, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res.type('html').send(`
      <html><body style="font-family:sans-serif;background:#08120c;color:#e8f5d8;padding:40px">
        <h1>Creative Web Offline</h1>
        <p>API is running. Start the Vite frontend with <code>npm run dev</code>.</p>
        <p>Health: <a href="/api/health" style="color:#c8ff4d">/api/health</a></p>
      </body></html>
    `);
  });
}

httpServer.listen(PORT, HOST, () => {
  console.log(`Studio server http://${HOST}:${PORT}`);
});
