import '../styles/main.css';
import { mountNav } from '../nav.js';
import p5 from 'p5';

mountNav('p5');

const host = document.querySelector('#host');

new p5((sketch) => {
  sketch.setup = () => {
    sketch.createCanvas(host.clientWidth, host.clientHeight);
    sketch.background(8, 18, 12);
    sketch.noStroke();
  };

  sketch.draw = () => {
    sketch.fill(8, 18, 12, 12);
    sketch.rect(0, 0, sketch.width, sketch.height);
    const x = sketch.mouseX || sketch.width / 2;
    const y = sketch.mouseY || sketch.height / 2;
    for (let i = 0; i < 8; i += 1) {
      const angle = sketch.frameCount * 0.01 + i;
      sketch.fill(200, 255, 77, 28);
      sketch.circle(x + Math.cos(angle) * 40 * i, y + Math.sin(angle * 0.8) * 28 * i, 18 + i * 3);
      sketch.fill(255, 90, 217, 18);
      sketch.circle(x - Math.sin(angle) * 50, y + Math.cos(angle) * 36, 12);
    }
  };

  sketch.windowResized = () => {
    sketch.resizeCanvas(host.clientWidth, host.clientHeight);
  };
}, host);
