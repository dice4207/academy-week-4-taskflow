import { addTask, completeTask, filterByStatus, getStats } from './taskManager.js';
import { sampleTasks } from './sampleData.js';
import { loadTasks, saveTasks } from './taskStorage.js';
import { loadQuote } from './quote.js';

const storageKey = 'taskflow-week-04';
const form = document.querySelector('#task-form');
const title = document.querySelector('#task-title');
const filter = document.querySelector('#status-filter');
const list = document.querySelector('#task-list');
const stats = document.querySelector('#stats');
const quoteButton = document.querySelector('#quote-button');
const quoteStatus = document.querySelector('#quote-status');
// Defer accessing localStorage until the helpers can catch storage failures.
const storage = {
  getItem: key => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
};
let tasks = loadTasks(storage, storageKey, sampleTasks);

function save() {
  saveTasks(storage, storageKey, tasks);
}

function render() {
  const counts = getStats(tasks);
  stats.textContent = counts.total + ' tasks · ' + counts.todo + ' open';
  list.replaceChildren();
  for (const task of filterByStatus(tasks, filter.value)) {
    const item = document.createElement('li');
    item.className = 'task-card';
    const label = document.createElement('strong');
    label.textContent = task.title;
    const button = document.createElement('button');
    button.textContent = task.status === 'done' ? 'Done' : 'Complete';
    button.disabled = task.status === 'done';
    button.addEventListener('click', () => {
      tasks = completeTask(tasks, task.id);
      save();
      render();
      filter.focus();
    });
    item.append(label, button);
    list.append(item);
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  tasks = addTask(tasks, title.value, crypto.randomUUID());
  form.reset();
  save();
  render();
});
filter.addEventListener('change', render);
quoteButton.addEventListener('click', async () => {
  quoteButton.disabled = true;
  quoteStatus.textContent = 'Loading quote...';
  try {
    const { quote, author } = await loadQuote();
    quoteStatus.textContent = quote + ' — ' + author;
  } catch {
    quoteStatus.textContent = 'Quote unavailable. Try again.';
  } finally {
    quoteButton.disabled = false;
  }
});
render();
