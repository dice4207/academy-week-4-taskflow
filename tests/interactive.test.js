import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTasks, saveTasks } from '../src/taskStorage.js';
import { loadQuote } from '../src/quote.js';

const key = 'taskflow-week-04';
const fallback = [{ id: 'sample', title: 'Practice the lab', status: 'todo' }];
const saved = [{ id: 'saved', title: 'Keep my work', status: 'done' }];
function memoryStorage(data) {
  const values = new Map(data === undefined ? [] : [[key, data]]);
  return { getItem: name => values.get(name) ?? null, setItem: (name, value) => values.set(name, value) };
}

test('persistence saves and restores done tasks and an empty list', () => {
  const storage = memoryStorage();
  assert.equal(saveTasks(storage, key, saved), true);
  assert.deepEqual(JSON.parse(storage.getItem(key)), saved);
  assert.deepEqual(loadTasks(storage, key, fallback), saved);
  assert.equal(saveTasks(storage, key, []), true);
  assert.deepEqual(loadTasks(storage, key, fallback), []);
});

test('missing, invalid and unavailable storage use the fallback', () => {
  for (const value of [undefined, 'bad JSON', '{}', '[{"id":"x","title":"broken","status":"unknown"}]']) {
    assert.deepEqual(loadTasks(memoryStorage(value), key, fallback), fallback);
  }
  const blocked = { getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); } };
  assert.deepEqual(loadTasks(blocked, key, fallback), fallback);
  assert.equal(saveTasks(blocked, key, saved), false);
});

test('quotes use the random quote endpoint and parse a successful response', async () => {
  const example = { quote: 'One task at a time.', author: 'TaskFlow' };
  const result = await loadQuote(async url => {
    assert.equal(String(url), 'https://dummyjson.com/quotes/random');
    return new Response(JSON.stringify({ id: 1, ...example }));
  });
  assert.equal(result.quote, example.quote);
  assert.equal(result.author, example.author);
});

test('quote loading rejects HTTP and connection failures', async () => {
  await assert.rejects(loadQuote(async () => new Response('Unavailable', { status: 503 })));
  await assert.rejects(loadQuote(async () => { throw Error('Offline'); }));
});
