export const createTask = (title) => {
  if (!title) {
    throw new Error("Название задачи обязательно");
  }
  return { title, done: false };
}
