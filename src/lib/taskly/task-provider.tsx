import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { createTask, parseTasks, STORAGE_KEY, toggleTask, type Task } from "./tasks";

type TaskContextValue = {
  tasks: Task[];
  ready: boolean;
  storageError: string | null;
  add: (title: string, description: string, category: string) => boolean;
  toggle: (id: string) => boolean;
  remove: (id: string) => boolean;
};
const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);
  useEffect(() => {
    try {
      setTasks(parseTasks(localStorage.getItem(STORAGE_KEY)));
    } catch {
      setStorageError(
        "No pudimos leer tus tareas guardadas. No se sobrescribirán. Revisa el almacenamiento de este dispositivo y vuelve a abrir Taskly.",
      );
    }
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      try {
        setTasks(parseTasks(event.newValue));
        setStorageError(null);
      } catch {
        setStorageError("No pudimos leer las tareas guardadas en este dispositivo.");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function save(next: Task[]): boolean {
    if (!ready || storageError) return false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setTasks(next);
      return true;
    } catch {
      toast.error(
        "No se pudo guardar el cambio. Comprueba el espacio y los permisos de almacenamiento.",
      );
      return false;
    }
  }
  function add(title: string, description: string, category: string) {
    try {
      return save([createTask(title, description, category, crypto.randomUUID()), ...tasks]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No se pudo crear la tarea.");
      return false;
    }
  }
  return (
    <TaskContext.Provider
      value={{
        tasks,
        ready,
        storageError,
        add,
        toggle: (id) => save(toggleTask(tasks, id)),
        remove: (id) => save(tasks.filter((task) => task.id !== id)),
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("TaskProvider is required");
  return context;
}
