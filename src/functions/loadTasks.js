import { createTask } from "./createTask"

export const loadTasks = async (api) => {
  const resp = await api.fetchTitles()
  const tasks = []
  resp.map((t) => {tasks.push(createTask(t))})
  return tasks
}