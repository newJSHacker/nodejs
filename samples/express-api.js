import express from 'express';
import { v4 as uuid } from 'uuid';
import dayjs from 'dayjs';
import _ from 'lodash';

const app = express();
app.use(express.json());

const sketches = [
  { id: uuid(), title: 'Orbital Field', tags: ['three', '3d'] },
  { id: uuid(), title: 'Ink Drift', tags: ['p5', 'draw'] },
  { id: uuid(), title: 'Signal Desk', tags: ['tone', 'audio'] },
];

app.get('/sketches', (_req, res) => {
  res.json({ at: dayjs().toISOString(), items: _.sortBy(sketches, 'title') });
});

app.listen(4180, () => {
  console.log('Sample API http://127.0.0.1:4180/sketches');
});
