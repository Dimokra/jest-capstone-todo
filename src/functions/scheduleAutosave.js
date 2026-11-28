export const scheduleAutosave = (storage, tasks, delay = 1000) => {
  return setTimeout(() => {
    storage.save(tasks)
  }, delay);
}