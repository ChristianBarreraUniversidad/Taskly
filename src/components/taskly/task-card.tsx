import { Link } from "@tanstack/react-router";
import { BriefcaseBusiness, Check, House, MoreHorizontal, Store, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Category, Task } from "@/lib/taskly/tasks";
import { useTasks } from "@/lib/taskly/task-provider";

export function CategoryTag({ category }: { category: Category }) {
  const Icon = category === "Trabajo" ? BriefcaseBusiness : category === "Casa" ? House : Store;
  return (
    <span
      className={`category-tag ${category === "Trabajo" ? "work" : category === "Casa" ? "house" : "business"}`}
    >
      <Icon />
      {category}
    </span>
  );
}
export function StatusTag({ completed }: { completed: boolean }) {
  return (
    <span className={`status-tag ${completed ? "done" : ""}`}>
      {completed ? "Completada" : "Pendiente"}
    </span>
  );
}

export function TaskCard({
  task,
  preview = false,
  onDelete,
}: {
  task: Task;
  preview?: boolean;
  onDelete?: (task: Task) => void;
}) {
  const { toggle, storageError } = useTasks();
  const content = (
    <>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <div className="task-tags">
        <CategoryTag category={task.category} />
        <StatusTag completed={task.completed} />
      </div>
    </>
  );
  return (
    <article className={`task-card ${task.completed ? "completed" : "pending"}`}>
      {!preview && (
        <Button
          variant="completion"
          data-completed={task.completed}
          aria-label={`${task.completed ? "Marcar como pendiente" : "Completar"}: ${task.title}`}
          aria-pressed={task.completed}
          disabled={Boolean(storageError)}
          onClick={() => toggle(task.id)}
          title={task.completed ? "Marcar como pendiente" : "Marcar como completada"}
        >
          {task.completed && <Check />}
        </Button>
      )}
      {preview ? (
        <div className="task-content">{content}</div>
      ) : (
        <Link
          className="task-content"
          to="/tareas/$id"
          params={{ id: task.id }}
          aria-label={`Ver detalles: ${task.title}`}
        >
          {content}
        </Link>
      )}
      {!preview && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="task-menu"
              aria-label={`Opciones: ${task.title}`}
              title="Opciones de tarea"
            >
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              className="text-destructive"
              disabled={Boolean(storageError)}
              onSelect={() => onDelete?.(task)}
            >
              <Trash2 />
              Eliminar tarea
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </article>
  );
}
