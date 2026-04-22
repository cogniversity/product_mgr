"use client";

import { useState } from "react";

const availableTasks = [
  { id: "task-c", title: "Integration mapping", priority: "P0" },
  { id: "task-d", title: "Demo asset packaging", priority: "P1" },
];

export function ContributorDashboard() {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  return (
    <section style={{ border: "1px solid #ddd", padding: 16 }}>
      <h2>Contributor Workspace</h2>
      <p>Current utilization: 70%</p>
      <h3>Available to Pick</h3>
      <ul>
        {availableTasks.map((task) => (
          <li key={task.id}>
            {task.title} ({task.priority})
            <button
              type="button"
              onClick={() => setSelectedTask(task.id)}
              style={{ marginLeft: 8 }}
            >
              Preview impact
            </button>
          </li>
        ))}
      </ul>
      {selectedTask ? (
        <div>
          If you self-assign {selectedTask}: utilization goes to 95%, Task B
          shifts by +3 days.
        </div>
      ) : null}
    </section>
  );
}
