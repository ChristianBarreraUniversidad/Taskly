import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { TasklyLayout } from "@/components/taskly/layout";
import { useTasks } from "@/lib/taskly/task-provider";
import { categories, isCategory } from "@/lib/taskly/tasks";
import { pageHead } from "@/lib/taskly/metadata";

export const Route = createFileRoute("/agregar")({
  validateSearch: (search: Record<string, unknown>): { from?: "home" | "tasks" } =>
    search["from"] === "home" ? { from: "home" } : { from: "tasks" },
  head: () =>
    pageHead(
      "Agregar tarea",
      "Crea una actividad de Trabajo, Casa o Negocios y guárdala en tu dispositivo con Taskly.",
    ),
  component: AddTaskPage,
});

function AddTaskPage() {
  const { from } = Route.useSearch();
  const backTo = from === "home" ? "/" : "/tareas";
  const { add, storageError } = useTasks();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!title.trim()) next["title"] = "Escribe el nombre de la tarea.";
    if (!description.trim()) next["description"] = "Escribe una descripción.";
    if (!isCategory(category)) next["category"] = "Selecciona un tipo de tarea.";
    setErrors(next);
    if (Object.keys(next).length) return;
    if (add(title, description, category)) {
      toast.success("Tarea guardada correctamente.");
      void navigate({ to: "/tareas" });
    }
  }
  return (
    <TasklyLayout backTo={backTo}>
      <div className="form-layout">
        <div className="page-intro">
          <h1>Agregar tarea</h1>
          <p>Dale espacio a tu siguiente paso.</p>
        </div>
        <form className="task-form" onSubmit={submit} noValidate>
          <div className="form-field">
            <label htmlFor="task-title">
              Nombre de la tarea <span>*</span>
            </label>
            <input
              id="task-title"
              className="form-control"
              placeholder="¿Qué quieres hacer?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              aria-invalid={Boolean(errors["title"])}
              aria-describedby={errors["title"] ? "title-error" : undefined}
            />
            {errors["title"] && (
              <p className="field-error" id="title-error" role="alert">
                {errors["title"]}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="task-description">
              Descripción <span>*</span>
            </label>
            <textarea
              id="task-description"
              className="form-control"
              placeholder="Escribe los detalles de tu actividad…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              aria-invalid={Boolean(errors["description"])}
              aria-describedby={errors["description"] ? "description-error" : undefined}
            />
            {errors["description"] && (
              <p className="field-error" id="description-error" role="alert">
                {errors["description"]}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="task-category">
              Tipo de tarea <span>*</span>
            </label>
            <select
              id="task-category"
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              aria-invalid={Boolean(errors["category"])}
              aria-describedby={errors["category"] ? "category-error" : undefined}
            >
              <option value="" disabled>
                Selecciona una categoría
              </option>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            {errors["category"] && (
              <p className="field-error" id="category-error" role="alert">
                {errors["category"]}
              </p>
            )}
          </div>
          <div className="form-actions">
            <Button size="lg" type="submit" disabled={Boolean(storageError)}>
              <Check />
              Guardar tarea
            </Button>
            <Button variant="outline" asChild>
              <Link to={backTo}>Cancelar</Link>
            </Button>
          </div>
        </form>
      </div>
    </TasklyLayout>
  );
}
