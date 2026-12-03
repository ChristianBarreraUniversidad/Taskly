import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, Clock3, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TasklyLayout } from "@/components/taskly/layout";
import { EmptyState } from "@/components/taskly/empty-state";
import { TaskCard } from "@/components/taskly/task-card";
import { useTasks } from "@/lib/taskly/task-provider";
import { summary } from "@/lib/taskly/tasks";
import { pageHead } from "@/lib/taskly/metadata";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Inicio",
      "Tu resumen personal de actividades: tareas pendientes, completadas y progreso en Taskly.",
    ),
  component: Index,
});

function Index() {
  const { tasks } = useTasks();
  const stats = summary(tasks);
  return (
    <TasklyLayout active="home">
      <section className="greeting">
        <div className="greeting-eyebrow">
          <Sparkles size={15} />
          Un nuevo día, nuevas posibilidades
        </div>
        <h1>
          ¡Hola, <span>Christian!</span>
          <br />
          ¿Qué tenemos para hoy?
        </h1>
        <p>Organiza tus actividades y haz que cada día cuente.</p>
      </section>
      <section aria-label="Resumen de actividades">
        <div className="section-heading">
          <h2>Tu resumen</h2>
          <span className="section-label">Cada paso cuenta</span>
        </div>
        <div className="summary-grid">
          <div className="summary-card pending">
            <div>
              <span className="summary-number">{stats.pending}</span>
              <span className="summary-label">Tareas pendientes</span>
            </div>
            <span className="summary-icon">
              <Clock3 size={23} />
            </span>
          </div>
          <div className="summary-card completed">
            <div>
              <span className="summary-number">{stats.completed}</span>
              <span className="summary-label">Tareas completadas</span>
            </div>
            <span className="summary-icon">
              <CircleCheck size={23} />
            </span>
          </div>
        </div>
      </section>
      <section className="progress-section" aria-label="Progreso">
        <div className="progress-heading">
          <span>Tu progreso</span>
          <strong>{stats.progress}%</strong>
        </div>
        <progress
          className="progress-track"
          max={100}
          value={stats.progress}
          aria-label="Porcentaje de tareas completadas"
        />
        <div className="progress-caption">
          <span>
            {stats.completed} de {stats.total} tareas completadas
          </span>
          <span>
            {stats.progress === 100 && stats.total > 0 ? "¡Lo lograste!" : "A tu ritmo, sin prisa"}
          </span>
        </div>
      </section>
      <section>
        <div className="section-heading">
          <h2>Tus actividades</h2>
          <Button variant="link" size="sm" asChild>
            <Link to="/tareas">
              Ver todas
              <ArrowRight />
            </Link>
          </Button>
        </div>
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="task-list">
            {tasks.slice(0, 3).map((task) => (
              <TaskCard key={task.id} task={task} preview />
            ))}
          </div>
        )}
      </section>
    </TasklyLayout>
  );
}
