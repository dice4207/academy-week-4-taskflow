export function addTask(tasks, title, id) {
  const value = title.trim();
  if (!value || value.length > 120 || !id || tasks.some(task => task.id === id)) return tasks;
  return [...tasks, { id, title: value, status: 'todo' }];
}
export function filterByStatus(tasks, status) {
  return status === 'all' ? tasks : tasks.filter(task => task.status === status);
}
export function completeTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, status: 'done' } : task);
}
export function getStats(tasks) {
  const done = tasks.filter(task => task.status === 'done').length;
  return { total: tasks.length, todo: tasks.length - done, done };
}
