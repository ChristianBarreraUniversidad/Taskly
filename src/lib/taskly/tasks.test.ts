import { describe, expect, it } from "vitest";
import { categories, createTask, filterTasks, parseTasks, summary, toggleTask } from "./tasks";

describe("Taskly rules", () => {
  it("starts without simulated tasks", () => {
    expect(parseTasks(null)).toEqual([]);
  });
  it("has exactly Trabajo, Casa and Negocios categories", () => {
    expect(categories).toEqual(["Trabajo", "Casa", "Negocios"]);
  });
  it("requires a nonblank title", () => {
    expect(() => createTask("  ", "Descripción", "Casa", "1")).toThrow();
  });
  it("requires a nonblank description", () => {
    expect(() => createTask("Comprar", "  ", "Casa", "1")).toThrow();
  });
  it("rejects categories outside the three allowed options", () => {
    expect(() => createTask("Comprar", "Pan", "Personal", "1")).toThrow();
  });
  it("creates every task pending", () => {
    expect(createTask(" Comprar ", " Pan ", "Casa", "1")).toEqual({
      id: "1",
      title: "Comprar",
      description: "Pan",
      category: "Casa",
      completed: false,
    });
  });
  it("reports 0 percent for no tasks", () => {
    expect(summary([])).toEqual({ total: 0, pending: 0, completed: 0, progress: 0 });
  });
  it("computes completion relative to the total and updates counters", () => {
    const tasks = [createTask("A", "A", "Trabajo", "1"), createTask("B", "B", "Casa", "2")];
    expect(summary(toggleTask(tasks, "1"))).toEqual({
      total: 2,
      pending: 1,
      completed: 1,
      progress: 50,
    });
  });
  it("a second toggle returns a completed task to pending", () => {
    const tasks = [createTask("A", "A", "Trabajo", "1")];
    expect(toggleTask(toggleTask(tasks, "1"), "1")).toEqual(tasks);
  });
  it("filters without modifying or losing tasks", () => {
    const tasks = toggleTask(
      [createTask("A", "A", "Trabajo", "1"), createTask("B", "B", "Casa", "2")],
      "1",
    );
    expect(filterTasks(tasks, "pending").map((t) => t.id)).toEqual(["2"]);
    expect(filterTasks(tasks, "completed").map((t) => t.id)).toEqual(["1"]);
    expect(filterTasks(tasks, "all")).toEqual(tasks);
    expect(tasks).toHaveLength(2);
  });
  it("round trips all task data for persistence", () => {
    const tasks = [createTask("A", "Descripción completa", "Negocios", "1")];
    expect(parseTasks(JSON.stringify(tasks))).toEqual(tasks);
  });
  it("does not silently discard corrupt stored data", () => {
    expect(() => parseTasks('[{"id":"1"}]')).toThrow();
  });
});
