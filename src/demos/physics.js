import '../styles/main.css';
import { mountNav } from '../nav.js';
import Matter from 'matter-js';

mountNav('physics');

const host = document.querySelector('#host');
const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint } = Matter;

const engine = Engine.create();
const render = Render.create({
  element: host,
  engine,
  options: {
    width: host.clientWidth,
    height: host.clientHeight,
    background: '#08120c',
    wireframes: false,
  },
});

function wall(x, y, w, h) {
  return Bodies.rectangle(x, y, w, h, { isStatic: true, render: { fillStyle: '#122018' } });
}

const w = host.clientWidth;
const h = host.clientHeight;
Composite.add(engine.world, [
  wall(w / 2, h + 30, w, 80),
  wall(-30, h / 2, 80, h),
  wall(w + 30, h / 2, 80, h),
]);

function drop(x = Math.random() * w, y = 40) {
  const body = Math.random() > 0.5
    ? Bodies.circle(x, y, 12 + Math.random() * 18, { render: { fillStyle: '#c8ff4d' }, restitution: 0.7 })
    : Bodies.rectangle(x, y, 24, 24, { render: { fillStyle: '#ff5ad9' }, angle: Math.random() });
  Composite.add(engine.world, body);
}

for (let i = 0; i < 18; i += 1) drop();

const mouse = Mouse.create(render.canvas);
Composite.add(engine.world, MouseConstraint.create(engine, {
  mouse,
  constraint: { stiffness: 0.2, render: { visible: false } },
}));

host.addEventListener('click', (event) => {
  const bounds = host.getBoundingClientRect();
  drop(event.clientX - bounds.left, event.clientY - bounds.top);
});

Render.run(render);
Runner.run(Runner.create(), engine);
