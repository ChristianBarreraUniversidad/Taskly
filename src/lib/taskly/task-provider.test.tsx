import { act, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TaskProvider, useTasks } from "./task-provider";
import { STORAGE_KEY, createTask } from "./tasks";

let state: ReturnType<typeof useTasks> | null = null;
function Probe() {
  state = useTasks();
  return <div>{state.ready ? state.tasks.length : "loading"}</div>;
}
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  state = null;
});
describe("Taskly persistence", () => {
  it("restores tasks on opening the app", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([createTask("Comprar", "Pan", "Casa", "1")]));
    render(
      <TaskProvider>
        <Probe />
      </TaskProvider>,
    );
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(state?.tasks[0]?.title).toBe("Comprar");
  });
  it("writes a newly created pending task to localStorage", () => {
    render(
      <TaskProvider>
        <Probe />
      </TaskProvider>,
    );
    act(() => {
      state?.add("Comprar", "Pan", "Casa");
    });
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    expect(saved).toEqual([
      expect.objectContaining({
        title: "Comprar",
        description: "Pan",
        category: "Casa",
        completed: false,
        id: expect.any(String),
      }),
    ]);
  });
  it("persists toggles in both directions", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([createTask("Comprar", "Pan", "Casa", "1")]));
    render(
      <TaskProvider>
        <Probe />
      </TaskProvider>,
    );
    act(() => {
      state?.toggle("1");
    });
    expect(localStorage.getItem(STORAGE_KEY)).toContain('"completed":true');
    act(() => {
      state?.toggle("1");
    });
    expect(localStorage.getItem(STORAGE_KEY)).toContain('"completed":false');
  });
  it("removes tasks from persistent storage", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([createTask("Comprar", "Pan", "Casa", "1")]));
    render(
      <TaskProvider>
        <Probe />
      </TaskProvider>,
    );
    act(() => {
      state?.remove("1");
    });
    expect(localStorage.getItem(STORAGE_KEY)).toBe("[]");
    expect(state?.tasks).toEqual([]);
  });
  it("does not show a change as saved when storage fails", () => {
    render(
      <TaskProvider>
        <Probe />
      </TaskProvider>,
    );
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("No space");
    });
    act(() => {
      expect(state?.add("Comprar", "Pan", "Casa")).toBe(false);
    });
    expect(state?.tasks).toEqual([]);
  });
  it("preserves unreadable stored data", () => {
    localStorage.setItem(STORAGE_KEY, "corrupt");
    render(
      <TaskProvider>
        <Probe />
      </TaskProvider>,
    );
    act(() => {
      expect(state?.add("Comprar", "Pan", "Casa")).toBe(false);
    });
    expect(localStorage.getItem(STORAGE_KEY)).toBe("corrupt");
  });
});
