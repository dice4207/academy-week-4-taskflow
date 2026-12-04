function isTask(task) {
  return task !== null && typeof task === 'object'
    && typeof task.id === 'string' && task.id.trim().length > 0
    && typeof task.title === 'string' && task.title.trim().length > 0
    && (task.status === 'todo' || task.status === 'done');
}

export function loadTasks(storage, key, fallback) {
  try {
    const saved = storage.getItem(key);
    if (saved === null) return fallback;

    const tasks = JSON.parse(saved);
    return Array.isArray(tasks) && tasks.every(isTask) ? tasks : fallback;
  } catch {
    return fallback;
  }
}

export function saveTasks(storage, key, tasks) {
  try {
    storage.setItem(key, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}
