"use client";

import { useState } from "react";

const roadmapItems = [
  { title: "Core Feature X", forecast: "2026-06-15", movement: "+1w" },
  { title: "Integration Y", forecast: "2026-07-02", movement: "-2w" },
];

export function PmDashboard() {
  const [view, setView] = useState<"baseline" | "outlook">("outlook");

  return (
    <section style={{ border: "1px solid #ddd", padding: 16 }}>
      <h2>PM Command Center</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" onClick={() => setView("baseline")}>
          Baseline Plan
        </button>
        <button type="button" onClick={() => setView("outlook")}>
          Current Outlook
        </button>
      </div>
      <p>Active view: {view}</p>
      <ul>
        {roadmapItems.map((item) => (
          <li key={item.title}>
            {item.title} - {item.forecast} ({item.movement})
          </li>
        ))}
      </ul>
      <div>
        Impact preview: Moving Integration Y to P0 shifts Core Feature X by +10
        days.
      </div>
    </section>
  );
}
