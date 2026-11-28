import { createTask } from "../functions/createTask";

export const addTask = (tasks, title) => ([...tasks, createTask(title)])