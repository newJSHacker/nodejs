import chroma from 'chroma-js';
import Color from 'color';

const seed = chroma.random();
const scale = chroma.scale([seed.darken(2), seed, '#f4ff8a']).mode('lch').colors(6);
const contrast = Color(scale[5]).isLight() ? 'dark text' : 'light text';

console.log('Seed', seed.hex());
console.log('Scale', scale.join(' '));
console.log('Headline contrast hint:', contrast);
