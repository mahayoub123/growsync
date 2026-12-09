import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, 'db.json');
const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const PORT = process.env.PORT || 4000;
const STATUSES = ['ended', 'running', 'pending'];

// ---------- tiny JSON-file database ----------
let db = { users: [], tasks: [], team: [], meetings: [] };
if (fs.existsSync(DB_FILE)) {
  try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); } catch { /* start fresh */ }
}
const save = () => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));

const dayOffset = (n) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.toISOString();
};

function seed(userId) {
  const tasks = [
    ['Responsive layout', 'ended', -5, -5], ['User research', 'ended', -6, -6],
    ['Landing page', 'ended', -4, -4], ['Design system', 'ended', -3, -3],
    ['Login flow', 'ended', -2, -2], ['Database schema', 'ended', -2, -2],
    ['Mobile app QA', 'ended', -1, -1], ['Release notes', 'ended', 0, 0],
    ['Github repository', 'running', 3, null], ['API integration', 'running', 5, null],
    ['Analytics report', 'running', 7, null], ['Client feedback', 'pending', 2, null],
  ];
  tasks.forEach(([title, status, due, done]) =>
    db.tasks.push({ id: randomUUID(), userId, title, status, due: dayOffset(due), completedAt: done === null ? null : dayOffset(done) }));
  [['Johnson', 'Frontend developer', 'Responsive Layout', 'completed'],
   ['Alex', 'Backend developer', 'Github Repository', 'inprogress'],
   ['Maria', 'Designer', 'Design System', 'inprogress']]
    .forEach(([name, role, task, state]) => db.team.push({ id: randomUUID(), userId, name, role, task, state }));
  db.meetings.push(
    { id: randomUUID(), userId, title: 'Meeting with HTX Company', date: dayOffset(1), from: '14:00', to: '16:00' },
    { id: randomUUID(), userId, title: 'Sprint planning', date: dayOffset(3), from: '10:00', to: '11:00' });
}

// ---------- helpers ----------
const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const sign = (u) => jwt.sign({ id: u.id }, SECRET, { expiresIn: '7d' });
const pub = (u) => ({ id: u.id, name: u.name, email: u.email });
const strip = ({ userId, ...rest }) => rest;
const fail = (res, code, status = 400) => res.status(status).json({ error: code });
const validDate = (v) => (v && !Number.isNaN(Date.parse(v)) ? new Date(v).toISOString() : dayOffset(7));

function auth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    const { id } = jwt.verify(token, SECRET);
    const user = db.users.find((u) => u.id === id);
    if (!user) return fail(res, 'unauthorized', 401);
    req.user = user;
    next();
  } catch {
    fail(res, 'unauthorized', 401);
  }
}

// ---------- auth ----------
app.post('/api/auth/signup', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || password.length < 6) return fail(res, 'invalid_input');
  if (db.users.some((u) => u.email === email)) return fail(res, 'email_taken', 409);
  const user = { id: randomUUID(), name, email, passwordHash: await bcrypt.hash(password, 10) };
  db.users.push(user);
  seed(user.id);
  save();
  res.status(201).json({ token: sign(user), user: pub(user) });
});

app.post('/api/auth/login', async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = db.users.find((u) => u.email === email);
  if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.passwordHash))) {
    return fail(res, 'invalid_credentials', 401);
  }
  res.json({ token: sign(user), user: pub(user) });
});

app.get('/api/me', auth, (req, res) => res.json({ user: pub(req.user) }));
app.patch('/api/me', auth, (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return fail(res, 'invalid_input');
  req.user.name = name;
  save();
  res.json({ user: pub(req.user) });
});

// ---------- dashboard ----------
app.get('/api/dashboard', auth, (req, res) => {
  const tasks = db.tasks.filter((t) => t.userId === req.user.id);
  const count = (s) => tasks.filter((t) => t.status === s).length;
  const weekly = [];
  for (let i = 6; i >= 0; i--) {
    const end = new Date();
    end.setDate(end.getDate() - i);
    end.setHours(23, 59, 59, 999);
    weekly.push({
      date: end.toISOString(),
      value: tasks.filter((t) => t.status === 'ended' && t.completedAt && new Date(t.completedAt) <= end).length,
    });
  }
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const meeting = db.meetings
    .filter((m) => m.userId === req.user.id && new Date(m.date) >= startOfToday)
    .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
  res.json({
    stats: { total: tasks.length, ended: count('ended'), running: count('running'), pending: count('pending') },
    weekly,
    meeting: meeting ? strip(meeting) : null,
  });
});

// ---------- tasks ----------
app.get('/api/tasks', auth, (req, res) =>
  res.json(db.tasks.filter((t) => t.userId === req.user.id).sort((a, b) => new Date(a.due) - new Date(b.due)).map(strip)));

app.post('/api/tasks', auth, (req, res) => {
  const title = String(req.body.title || '').trim();
  const status = STATUSES.includes(req.body.status) ? req.body.status : 'pending';
  if (!title) return fail(res, 'invalid_input');
  const task = { id: randomUUID(), userId: req.user.id, title, status, due: validDate(req.body.due), completedAt: status === 'ended' ? new Date().toISOString() : null };
  db.tasks.push(task);
  save();
  res.status(201).json(strip(task));
});

app.post('/api/tasks/import', auth, (req, res) => {
  const list = Array.isArray(req.body.tasks) ? req.body.tasks.slice(0, 200) : null;
  if (!list) return fail(res, 'invalid_input');
  const added = list
    .filter((t) => t && String(t.title || '').trim())
    .map((t) => {
      const status = STATUSES.includes(t.status) ? t.status : 'pending';
      return { id: randomUUID(), userId: req.user.id, title: String(t.title).trim(), status, due: validDate(t.due), completedAt: status === 'ended' ? new Date().toISOString() : null };
    });
  db.tasks.push(...added);
  save();
  res.status(201).json({ imported: added.length });
});

app.patch('/api/tasks/:id', auth, (req, res) => {
  const task = db.tasks.find((t) => t.id === req.params.id && t.userId === req.user.id);
  if (!task) return fail(res, 'not_found', 404);
  if (STATUSES.includes(req.body.status)) {
    task.status = req.body.status;
    task.completedAt = task.status === 'ended' ? new Date().toISOString() : null;
  }
  if (typeof req.body.title === 'string' && req.body.title.trim()) task.title = req.body.title.trim();
  save();
  res.json(strip(task));
});

app.delete('/api/tasks/:id', auth, (req, res) => {
  db.tasks = db.tasks.filter((t) => !(t.id === req.params.id && t.userId === req.user.id));
  save();
  res.status(204).end();
});

// ---------- team & meetings ----------
app.get('/api/team', auth, (req, res) => res.json(db.team.filter((m) => m.userId === req.user.id).map(strip)));

app.post('/api/team', auth, (req, res) => {
  const name = String(req.body.name || '').trim();
  if (!name) return fail(res, 'invalid_input');
  const member = { id: randomUUID(), userId: req.user.id, name, role: String(req.body.role || '').trim(), task: String(req.body.task || '').trim(), state: 'pending' };
  db.team.push(member);
  save();
  res.status(201).json(strip(member));
});

app.delete('/api/team/:id', auth, (req, res) => {
  db.team = db.team.filter((m) => !(m.id === req.params.id && m.userId === req.user.id));
  save();
  res.status(204).end();
});

app.get('/api/meetings', auth, (req, res) => res.json(db.meetings.filter((m) => m.userId === req.user.id).map(strip)));

app.listen(PORT, () => console.log(`GrowSync API running on http://localhost:${PORT}`));
