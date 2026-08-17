import '../styles/main.css';
import { mountNav } from '../nav.js';
import { createNoise2D } from 'simplex-noise';
import chroma from 'chroma-js';
import axios from 'axios';

mountNav('generative');

const host = document.querySelector('#host');
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
host.append(canvas);

let colors = ['#08120c', '#1d3324', '#c8ff4d', '#ff5ad9'];
let noise2D = createNoise2D();

function resize() {
  canvas.width = host.clientWidth;
  canvas.height = host.clientHeight;
  paint();
}

function paint() {
  const { width, height } = canvas;
  const image = ctx.createImageData(width, height);
  const scale = chroma.scale(colors).mode('lch');
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const n = (noise2D(x / 180, y / 180) + 1) / 2;
      const [r, g, b] = scale(n).rgb();
      const i = (y * width + x) * 4;
      image.data[i] = r;
      image.data[i + 1] = g;
      image.data[i + 2] = b;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
}

async function reseed() {
  noise2D = createNoise2D();
  try {
    const { data } = await axios.get(`/api/palette?seed=${Date.now()}`);
    colors = data.colors;
  } catch {
    colors = chroma.scale(['#08120c', chroma.random(), '#f4ff8a']).colors(5);
  }
  paint();
}

document.querySelector('#reseed').addEventListener('click', reseed);
window.addEventListener('resize', resize);
resize();
