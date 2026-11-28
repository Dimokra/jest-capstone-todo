import {
  addTask,
  countActive,
  createTask,
  findTask,
  removeTask,
  summarizeTasks,
  toggleTask,
  loadTasks,
  scheduleAutosave,
} from "./imports";

// ============================================================
// ОБРАЗЕЦ: так тестируется createTask. Повторите приём для остальных.
// ============================================================
describe("createTask", () => {
  test("создаёт активную задачу", () => {
    expect(createTask("Хлеб")).toEqual({ title: "Хлеб", done: false });
  });

  test.each([[""], [null], [undefined]])(
    "бросает ошибку на входе %p",
    (bad) => {
      expect(() => createTask(bad)).toThrow("Название задачи обязательно");
    }
  );
});


// ============================================================
// ВАША РАБОТА. Пишите по TDD: сначала красный тест, потом код в todo.js.
// Подсказки — какие техники где применить:
//
// toggleTask      → toEqual + проверка иммутабельности (исходная задача не изменилась)
// addTask         → toEqual на новый массив
// removeTask      → toEqual на массив без удалённой
// findTask        → toBeDefined / toBeUndefined
// countActive     → toBe(число); проверьте пустой и смешанный список
// summarizeTasks  → toMatchSnapshot
// loadTasks       → мок api (jest.fn().mockResolvedValue), await, toHaveBeenCalledTimes;
//                   ошибка сети: mockRejectedValue + rejects.toThrow
// scheduleAutosave→ jest.useFakeTimers(); not.toHaveBeenCalled() до прокрутки;
//                   advanceTimersByTime; toHaveBeenCalledWith; useRealTimers() в afterEach;
//                   отдельно проверьте задержку ПО УМОЛЧАНИЮ (вызов без delay) — иначе
//                   ветка default-параметра останется непокрытой!
// ============================================================

describe('toggleTask', () => {
  test('Инвертирует done: false -> true', () => {
    expect(toggleTask({title: 'a', done: false})).toEqual({title: 'a', done: true})
  })
  test('Инвертирует done: true -> false', () => {
    expect(toggleTask({title: 'a', done: true})).toEqual({title: 'a', done: false})
  })
  test('Возврат нового обьекта без изменения исходных данных', () => {
    const task = {title: 'a', done: false}
    const result = toggleTask(task)
    expect(result).not.toBe(task)
    expect(task.done).toBe(false)
  })
  test('Двойной вызов возвращает исходное состояние', () => {
    const task = createTask('a')
    expect(toggleTask(toggleTask(task))).toEqual(task)
  })
})

describe('addTask', () => {
  test('Возвращает новый массив с добавленной в конец задачей', () => {
    const tasks = [createTask('a')]
    const result = addTask(tasks, "b")
    expect(result).toEqual([
      {title: 'a', done: false},
      {title: 'b', done: false}
    ])
  })
  test('Добавляет задачу в пустой список', () => {
    expect(addTask([], "a")).toEqual([{title: 'a', done: false}])
  })
  test('Нет изменений исходного массива', () => {
    const tasks = [createTask('a')]
    const snapshot = [...tasks]
    const result = addTask(tasks, "b")
    expect(result).not.toBe(tasks)
    expect(tasks).toEqual(snapshot)
    expect(tasks).toHaveLength(1)
  })
  test("Выбрасывает ошибку при пустом названии", () => {
    expect(() => addTask([], "")).toThrow('Название задачи обязательно')
  })
})

describe("removeTask", () => {
  test('Возвращает новый массив с удаленной задачей', () => { 
    const tasks = [createTask('a'), createTask('b')]
    const result = removeTask(tasks, "b")
    expect(result).toEqual([{title: 'a', done: false}])
  })
  test("Выброс ошибки при удалении несуществующей задачи", () => {
    const tasks = [createTask('a'), createTask('b')]
    expect(() => removeTask(tasks, "c")).toThrow("Задачи с таким именем не существует")
  })
  test("Выбрасывает ошибку при пустом названии", () => {
    const tasks = [createTask('a'), createTask('b')]
    expect(() => removeTask(tasks, "")).toThrow('Название задачи обязательно')
  })
  test('Нет изменений исходного массива', () => {
    const tasks = [createTask('a'), createTask('b')]
    const snapshot = [...tasks]
    const result = removeTask(tasks, "b")
    expect(result).not.toBe(tasks)
    expect(tasks).toEqual(snapshot)
    expect(tasks).toHaveLength(2)
  })
})

describe('findTask', () => {
  test('Возвращает задачу по имени', () => {
    const tasks = [createTask('a'), createTask('b')] 
    expect(findTask(tasks, "b")).toEqual({title: 'b', done: false})
  })
   test('возвращает ту же ссылку на объект из массива', () => {
    const target = createTask('b');
    const tasks = [createTask('a'), target];
    expect(findTask(tasks, 'b')).toBe(target);
  });
  test('возвращает undefined, если задачи нет', () => {
    expect(findTask([createTask('a')], 'c')).toBeUndefined();
  });

  test('возвращает undefined для пустого списка', () => {
    expect(findTask([], 'a')).toBeUndefined();
  });
});

describe('countAcive', () => {
  test('Подсчет только невыполненных задач', () => {
    const tasks = [
      createTask('a'),
      {title: 'b', done: true},
      createTask('c')
    ]
    expect(countActive(tasks)).toBe(2)
  })
  test("Возврат нуля для пустого списка", () => {
    expect(countActive([])).toBe(0)
  })
  
  test('возвращает 0, если все задачи выполнены', () => {
    const tasks = [
      { title: 'a', done: true },
      { title: 'b', done: true },
    ];
    expect(countActive(tasks)).toBe(0);
  });
})

describe('summarizeTasks', () => {
  test('возвращает общие значения', () => {
     const tasks = [
      { title: 'a', done: false },
      { title: 'b', done: true },
      { title: 'c', done: false },
     ]
     expect(summarizeTasks(tasks)).toEqual({
      total: 3,
      active: 2,
      done: 1,
      titles: ['a', 'b', 'c'],
     })
  })
  test('При пустом списке возвращается обьект с нулями и пустым массивом', () => {
     expect(summarizeTasks([])).toEqual({
      total: 0,
      active: 0,
      done: 0,
      titles: [],
    });
  });
  test('Сохранение порядка названий', () => {
    const tasks = [createTask('z'), createTask('a'), createTask('m')];
    expect(summarizeTasks(tasks).titles).toEqual(['z', 'a', 'm']);
  })
})

describe('loadTasks', () => {
  test('превращает массив названий в массив активных задач', async () => {
    const api = { fetchTitles: jest.fn().mockResolvedValue(['a', 'b']) };

    await expect(loadTasks(api)).resolves.toEqual([
      { title: 'a', done: false },
      { title: 'b', done: false },
    ]);
  });

  test('вызывает api.fetchTitles ровно один раз', async () => {
    const api = { fetchTitles: jest.fn().mockResolvedValue([]) };

    await loadTasks(api);

    expect(api.fetchTitles).toHaveBeenCalledTimes(1);
  });

  test('возвращает пустой массив, если сервер вернул пустой список', async () => {
    const api = { fetchTitles: jest.fn().mockResolvedValue([]) };

    await expect(loadTasks(api)).resolves.toEqual([]);
  });

  test('пробрасывает ошибку сети', async () => {
    const api = {
      fetchTitles: jest.fn().mockRejectedValue(new Error('Network down')),
    };

    await expect(loadTasks(api)).rejects.toThrow('Network down');
  });
});

describe('scheduleAutosave', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const makeStorage = () => ({ save: jest.fn() });

  test('не сохраняет синхронно при планировании', () => {
    const storage = makeStorage();
    scheduleAutosave(storage, [createTask('a')]);
    expect(storage.save).not.toHaveBeenCalled();
  });

  test('по умолчанию сохраняет через 1000 мс', () => {
    const storage = makeStorage();
    const tasks = [createTask('a')];

    scheduleAutosave(storage, tasks);

    jest.advanceTimersByTime(999);
    expect(storage.save).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(storage.save).toHaveBeenCalledTimes(1);
    expect(storage.save).toHaveBeenCalledWith(tasks);
  });

  test('использует переданную задержку', () => {
    const storage = makeStorage();
    const tasks = [createTask('a')];

    scheduleAutosave(storage, tasks, 500);

    jest.advanceTimersByTime(499);
    expect(storage.save).not.toHaveBeenCalled();

    jest.advanceTimersByTime(1);
    expect(storage.save).toHaveBeenCalledWith(tasks);
  });

  test('возвращает id таймера', () => {
    const id = scheduleAutosave(makeStorage(), []);
    expect(id).toBeDefined();
  });

  test('возвращённый id можно отменить через clearTimeout', () => {
    const storage = makeStorage();

    const id = scheduleAutosave(storage, [createTask('a')]);
    clearTimeout(id);
    jest.runAllTimers();

    expect(storage.save).not.toHaveBeenCalled();
  });
});