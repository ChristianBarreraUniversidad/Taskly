import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TasklyLayout } from "@/components/taskly/layout";
import { TaskCard } from "@/components/taskly/task-card";
import { EmptyState } from "@/components/taskly/empty-state";
import { DeleteConfirmation } from "@/components/taskly/delete-confirmation";
import { useTasks } from "@/lib/taskly/task-provider";
import { filterTasks, summary, type Task, type TaskFilter } from "@/lib/taskly/tasks";
import { pageHead } from "@/lib/taskly/metadata";

export const Route = createFileRoute("/tareas")({
  head: () =>
    pageHead(
      "Mis tareas",
      "Consulta, filtra y organiza tus tareas. Completa actividades y gestiona tu día con Taskly.",
    ),
  component: TasksPage,
});

function TasksPage() {
  const { tasks } = useTasks();
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [deleting, setDeleting] = useState<Task | null>(null);
  const stats = summary(tasks);
  const visible = filterTasks(tasks, filter);
  return (
    <TasklyLayout active="tasks">
      <div className="page-intro">
        <h1>Mis tareas</h1>
        <p>Un lugar para todo lo que quieres hacer.</p>
      </div>
      <div className="filter-bar" role="group" aria-label="Filtrar tareas">
        {(
          [
            { id: "all", label: "Todas", count: stats.total },
            { id: "pending", label: "Pendientes", count: stats.pending },
            { id: "completed", label: "Completadas", count: stats.completed },
          ] as const
        ).map((item) => (
          <Button
            key={item.id}
            variant="filter"
            data-active={filter === item.id}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
            <span className="filter-count">{item.count}</span>
          </Button>
        ))}
      </div>
      {visible.length === 0 ? (
        <EmptyState filtered={tasks.length > 0} />
      ) : (
        <div className="task-list">
          {visible.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={setDeleting} />
          ))}
        </div>
      )}
      <DeleteConfirmation task={deleting} onClose={() => setDeleting(null)} />
    </TasklyLayout>
  );
}
