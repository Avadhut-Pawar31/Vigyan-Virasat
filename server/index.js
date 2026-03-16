import express from 'express';
import cors from 'cors';
import { DISCOVERIES_DATA } from './data/discoveries.js';
import { QUIZ_DATA } from './data/quiz.js';
import { ORES_DATA } from './data/ores.js';
import { ALLOYS_DATA } from './data/alloys.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/plants',    (req, res) => res.json(DISCOVERIES_DATA));
app.get('/api/quiz',      (req, res) => res.json(QUIZ_DATA));
app.get('/api/ores',      (req, res) => res.json(ORES_DATA));
app.get('/api/alloys',    (req, res) => res.json(ALLOYS_DATA));

// Keep old /api/recipes pointing to alloys for backward compat
app.get('/api/recipes',   (req, res) => res.json(ALLOYS_DATA));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
