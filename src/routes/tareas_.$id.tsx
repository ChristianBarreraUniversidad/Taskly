import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Circle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TasklyLayout } from "@/components/taskly/layout";
import { CategoryTag, StatusTag } from "@/components/taskly/task-card";
import { DeleteConfirmation } from "@/components/taskly/delete-confirmation";
import { useTasks } from "@/lib/taskly/task-provider";
import { pageHead } from "@/lib/taskly/metadata";

export const Route = createFileRoute("/tareas_/$id")({
  head: () =>
    pageHead(
      "Detalles de tarea",
      "Consulta los detalles de tu actividad, cambia su estado o elimínala en Taskly.",
    ),
  component: TaskDetailPage,
});

function TaskDetailPage() {
  const { id } = Route.useParams();
  const { tasks, toggle, storageError } = useTasks();
  const task = tasks.find((item) => item.id === id);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  return (
    <TasklyLayout>
      <div className="form-layout">
        {task ? (
          <>
            <div className="page-intro">
              <p>Detalles de tarea</p>
            </div>
            <section className="details-body">
              <h1>{task.title}</h1>
              <div className="task-tags">
                <CategoryTag category={task.category} />
                <StatusTag completed={task.completed} />
              </div>
              <div className="details-description">
                <h2>Descripción</h2>
                <p>{task.description}</p>
              </div>
              <div className="detail-actions">
                <Button onClick={() => toggle(task.id)} disabled={Boolean(storageError)}>
                  {task.completed ? <Circle /> : <Check />}
                  {task.completed ? "Marcar como pendiente" : "Marcar como completada"}
                </Button>
                <Button
                  variant="outline"
                  className="text-destructive"
                  onClick={() => setDeleting(true)}
                  disabled={Boolean(storageError)}
                >
                  <Trash2 />
                  Eliminar tarea
                </Button>
                <Button variant="ghost" asChild>
                  <Link to="/tareas">
                    <ArrowLeft />
                    Regresar al listado
                  </Link>
                </Button>
              </div>
            </section>
            <DeleteConfirmation
              task={deleting ? task : null}
              onClose={() => setDeleting(false)}
              onDeleted={() => {
                void navigate({ to: "/tareas" });
              }}
            />
          </>
        ) : (
          <div className="page-intro">
            <h1>Tarea no encontrada</h1>
            <p>Esta actividad ya no está disponible en este dispositivo.</p>
            <Button variant="link" asChild>
              <Link to="/tareas">Regresar al listado</Link>
            </Button>
          </div>
        )}
      </div>
    </TasklyLayout>
  );
}
