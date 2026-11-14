import { createTask } from "../todo";

export const addTask = (tasks, title) => ([...tasks, createTask(title)])