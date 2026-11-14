export const findTask = (tasks, title) => {
    const res = tasks.find((i) => {i.title === title})
    return (res ? res : undefined)
}