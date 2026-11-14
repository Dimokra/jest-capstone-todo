import { countActive } from "./countActive.js"

export const summarizeTasks = (tasks) => {
    const active = countActive(tasks)
    return {
        total: tasks.length,
        active: countActive(tasks),
        done: tasks.length - active,
        titles: tasks.map((t) => t.title),
    }
}