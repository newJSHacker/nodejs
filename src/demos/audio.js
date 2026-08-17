import '../styles/main.css';
import { mountNav } from '../nav.js';
import * as Tone from 'tone';

mountNav('audio');

const notes = ['C3', 'D3', 'F3', 'G3', 'A3', 'C4', 'D4', 'F4'];
const pads = document.querySelector('#pads');
const status = document.querySelector('#status');

const synth = new Tone.PolySynth(Tone.Synth, {
  oscillator: { type: 'triangle' },
  envelope: { attack: 0.02, decay: 0.2, sustain: 0.2, release: 0.8 },
}).toDestination();

const drone = new Tone.Loop((time) => {
  synth.triggerAttackRelease('C2', '2n', time, 0.15);
}, '1m');

notes.forEach((note) => {
  const button = document.createElement('button');
  button.textContent = note;
  button.addEventListener('click', () => synth.triggerAttackRelease(note, '8n'));
  pads.append(button);
});

document.querySelector('#start').addEventListener('click', async () => {
  await Tone.start();
  status.textContent = `Audio running at ${Tone.context.sampleRate} Hz`;
});

document.querySelector('#drone').addEventListener('click', async () => {
  await Tone.start();
  if (drone.state === 'started') {
    drone.stop();
    Tone.Transport.stop();
    status.textContent = 'Drone off';
  } else {
    drone.start(0);
    Tone.Transport.start();
    status.textContent = 'Drone circling C2';
  }
});
