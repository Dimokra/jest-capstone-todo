export const removeTask = (tasks, title) => {
  if (!title) throw new Error("Название задачи обязательно");
  if (!tasks.some((t) => t.title === title)) throw new Error("Задачи с таким именем не существует");
  return tasks.filter((t) => t.title !== title);
};
