import '../styles/main.css';
import { mountNav } from '../nav.js';
import gsap from 'gsap';
import { animate } from 'animejs';

mountNav('motion');

const phrases = [
  'Quiet machines, loud color.',
  'Draw first. Explain later.',
  'A garden of local packets.',
  'Offline, but not dim.',
];

const headline = document.querySelector('#headline');
const kicker = document.querySelector('#kicker');
const line = document.querySelector('#line');

function play() {
  gsap.fromTo(headline, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' });
  gsap.fromTo(line, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.15 });
  animate(kicker, { letterSpacing: ['0.4em', '0.18em'], duration: 900, ease: 'out(3)' });
}

document.querySelector('#replay').addEventListener('click', play);
document.querySelector('#shuffle').addEventListener('click', () => {
  headline.textContent = phrases[Math.floor(Math.random() * phrases.length)];
  play();
});

play();
