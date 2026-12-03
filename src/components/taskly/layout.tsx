import { Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCheck, Home, ListTodo, Plus, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useTasks } from "@/lib/taskly/task-provider";

export function TasklyLayout({
  children,
  active,
  backTo = "/tareas",
}: {
  children: ReactNode;
  active?: "home" | "tasks";
  backTo?: "/" | "/tareas";
}) {
  const { storageError, ready } = useTasks();
  return (
    <div className="taskly-shell">
      <header className="taskly-header">
        <Link to="/" className="taskly-brand" aria-label="Taskly, inicio">
          <span className="taskly-logo">
            <CheckCheck strokeWidth={2.6} />
          </span>
          Taskly<span className="sr-only">Inicio</span>
        </Link>
        <span className="header-caption">
          <ShieldCheck />
          Tu espacio personal
        </span>
      </header>
      {!active && (
        <Button variant="ghost" className="back-link" asChild>
          <Link to={backTo}>
            <ArrowLeft />
            Volver
          </Link>
        </Button>
      )}
      {storageError && (
        <p className="storage-error" role="alert">
          {storageError}
        </p>
      )}
      <main className="enter-view">
        {ready ? (
          children
        ) : (
          <p className="py-12 text-muted-foreground" role="status">
            Cargando tus tareas…
          </p>
        )}
      </main>
      {active && (
        <>
          <Button variant="fab" asChild disabled={!ready || Boolean(storageError)}>
            <Link
              to="/agregar"
              search={{ from: active === "home" ? "home" : "tasks" }}
              aria-label="Agregar tarea"
              title="Agregar tarea"
            >
              <Plus />
            </Link>
          </Button>
          <nav className="taskly-navigation" aria-label="Navegación principal">
            <div className="nav-inner">
              <Button variant="nav" asChild data-active={active === "home"}>
                <Link to="/" aria-current={active === "home" ? "page" : undefined}>
                  <Home />
                  Inicio
                </Link>
              </Button>
              <Button variant="nav" asChild data-active={active === "tasks"}>
                <Link to="/tareas" aria-current={active === "tasks" ? "page" : undefined}>
                  <ListTodo />
                  Tareas
                </Link>
              </Button>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
