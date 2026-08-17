import '../styles/main.css';
import { mountNav } from '../nav.js';
import { tsParticles } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import confetti from 'canvas-confetti';

mountNav('particles');

await loadSlim(tsParticles);

await tsParticles.load({
  id: 'host',
  options: {
    background: { color: '#08120c' },
    particles: {
      number: { value: 80 },
      color: { value: ['#c8ff4d', '#ff5ad9', '#8aa37a'] },
      move: { enable: true, speed: 1.2 },
      opacity: { value: 0.6 },
      size: { value: { min: 1, max: 3 } },
      links: { enable: true, color: '#1d3324', distance: 130 },
    },
  },
});

function burst() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.7 },
    colors: ['#c8ff4d', '#ff5ad9', '#e8f5d8'],
  });
}

document.querySelector('#burst').addEventListener('click', burst);
document.querySelector('#host').addEventListener('click', burst);
