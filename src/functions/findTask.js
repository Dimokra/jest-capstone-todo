export const findTask = (tasks, title) => {
    if (!title) throw new Error("Имя задачи обязательно")
    if (tasks.length === 0) return undefined
    const res = tasks.find((i) => i.title === title)
    return (res ? res : undefined)
}