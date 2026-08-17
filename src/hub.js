import './styles/main.css';
import axios from 'axios';
import gsap from 'gsap';
import { io } from 'socket.io-client';

const cards = document.querySelector('#cards');
const health = document.querySelector('#health');

const fallback = [
  { id: 'three', title: 'Orbital Field', href: '/pages/three.html', blurb: 'Three.js nebula and drifting meshes' },
  { id: 'p5', title: 'Ink Drift', href: '/pages/p5.html', blurb: 'p5.js watercolor field' },
  { id: 'motion', title: 'Type Pulse', href: '/pages/motion.html', blurb: 'GSAP + Anime.js type choreography' },
  { id: 'audio', title: 'Signal Desk', href: '/pages/audio.html', blurb: 'Tone.js synth you can play locally' },
  { id: 'particles', title: 'Ember Swarm', href: '/pages/particles.html', blurb: 'tsparticles and confetti bursts' },
  { id: 'generative', title: 'Noise Garden', href: '/pages/generative.html', blurb: 'Simplex noise and chroma palettes' },
  { id: 'physics', title: 'Soft Collision', href: '/pages/physics.html', blurb: 'Matter.js falling forms' },
];

function render(demos) {
  cards.innerHTML = demos.map((demo, index) => `
    <a class="card" href="${demo.href}" data-i="${index}">
      <small>0${index + 1} / ${demo.id}</small>
      <h2>${demo.title}</h2>
      <p>${demo.blurb || 'Open the live sketch'}</p>
    </a>
  `).join('');

  gsap.from('.card', { y: 24, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'power2.out' });
}

render(fallback);

try {
  const [{ data: studio }, { data: live }] = await Promise.all([
    axios.get('/api/studio'),
    axios.get('/api/health'),
  ]);
  const merged = studio.demos.map((demo) => {
    const extra = fallback.find((item) => item.id === demo.id);
    return { ...extra, ...demo };
  });
  render(merged);
  health.textContent = `Local API ${live.ok ? 'online' : 'down'} · ${live.time}`;
} catch {
  health.textContent = 'Frontend only. Run npm run dev to start Express + Vite together.';
}

try {
  const socket = io({ transports: ['websocket'] });
  socket.on('studio:hello', (payload) => {
    health.textContent += ` · socket ${payload.id.slice(0, 6)}`;
  });
} catch {
  // Socket is optional on the hub page.
}
