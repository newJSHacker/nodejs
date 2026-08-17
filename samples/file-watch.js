import { watch } from 'node:fs';
import { resolve } from 'node:path';
import dayjs from 'dayjs';

const target = resolve(process.argv[2] || 'src');
console.log(`Watching ${target}`);
watch(target, { recursive: true }, (event, filename) => {
  console.log(`${dayjs().format('HH:mm:ss')} ${event} ${filename}`);
});
