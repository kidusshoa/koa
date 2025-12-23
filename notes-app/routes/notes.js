import Router from '@koa/router';
import { v4 as uuidv4 } from 'uuid';
import redis from '../lib/redis.js';

const router = new Router();
const NOTES_SET = 'notes';

router.get('/', async ctx => {
  const ids = await redis.sMembers(NOTES_SET);
  const notes = await Promise.all(ids.map(id => redis.get(`note:${id}`)));
  ctx.body = notes.filter(Boolean).map(n => JSON.parse(n));
});

router.get('/:id', async ctx => {
  const { id } = ctx.params;
  const data = await redis.get(`note:${id}`);
  if (!data) {
    ctx.status = 404;
    ctx.body = { error: 'Note not found' };
    return;
  }
  ctx.body = JSON.parse(data);
});

router.post('/', async ctx => {
  const { title, body } = ctx.request.body || {};
  if (!title) {
    ctx.status = 400;
    ctx.body = { error: 'Title is required' };
    return;
  }
  const id = uuidv4();
  const note = { id, title, body: body || '', createdAt: new Date().toISOString() };
  await redis.set(`note:${id}`, JSON.stringify(note));
  await redis.sAdd(NOTES_SET, id);
  ctx.status = 201;
  ctx.body = note;
});

router.put('/:id', async ctx => {
  const { id } = ctx.params;
  const existing = await redis.get(`note:${id}`);
  if (!existing) {
    ctx.status = 404;
    ctx.body = { error: 'Note not found' };
    return;
  }
  const { title, body } = ctx.request.body || {};
  if (!title) {
    ctx.status = 400;
    ctx.body = { error: 'Title is required' };
    return;
  }
  const note = JSON.parse(existing);
  note.title = title;
  note.body = body || '';
  note.updatedAt = new Date().toISOString();
  await redis.set(`note:${id}`, JSON.stringify(note));
  ctx.body = note;
});

router.delete('/:id', async ctx => {
  const { id } = ctx.params;
  const removed = await redis.del(`note:${id}`);
  if (!removed) {
    ctx.status = 404;
    ctx.body = { error: 'Note not found' };
    return;
  }
  await redis.sRem(NOTES_SET, id);
  ctx.status = 204;
});

export default router;
