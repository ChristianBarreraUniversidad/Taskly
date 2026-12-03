export const categories = ["Trabajo", "Casa", "Negocios"] as const;
export type Category = (typeof categories)[number];
export type Task = {
  id: string;
  title: string;
  description: string;
  category: Category;
  completed: boolean;
};
export type TaskFilter = "all" | "pending" | "completed";
export const STORAGE_KEY = "taskly.tasks.v1";

export function isCategory(value: unknown): value is Category {
  return categories.some((category) => category === value);
}

export function parseTasks(raw: string | null): Task[] {
  if (raw === null) return [];
  const value: unknown = JSON.parse(raw);
  if (
    !Array.isArray(value) ||
    !value.every((task: unknown) => {
      if (typeof task !== "object" || task === null) return false;
      const t = task as Record<string, unknown>;
      return (
        typeof t["id"] === "string" &&
        typeof t["title"] === "string" &&
        typeof t["description"] === "string" &&
        isCategory(t["category"]) &&
        typeof t["completed"] === "boolean"
      );
    })
  )
    throw new Error("Invalid stored tasks");
  return value as Task[];
}

export function createTask(title: string, description: string, category: string, id: string): Task {
  if (!title.trim()) throw new Error("Escribe el nombre de la tarea.");
  if (!description.trim()) throw new Error("Escribe una descripción.");
  if (!isCategory(category)) throw new Error("Selecciona un tipo de tarea.");
  return { id, title: title.trim(), description: description.trim(), category, completed: false };
}

export function summary(tasks: Task[]) {
  const completed = tasks.filter((task) => task.completed).length;
  return {
    completed,
    pending: tasks.length - completed,
    total: tasks.length,
    progress: tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100),
  };
}

export function filterTasks(tasks: Task[], filter: TaskFilter) {
  return tasks.filter(
    (task) => filter === "all" || (filter === "completed" ? task.completed : !task.completed),
  );
}

export function toggleTask(tasks: Task[], id: string) {
  return tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task));
}
