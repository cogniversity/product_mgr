"use client";

import { useState } from "react";

const upcoming = [
  "Initiative: Bank XYZ PoC - Jun",
  "Product B release - Jul",
];

export function LeaderDashboard() {
  const [scenarioApplied, setScenarioApplied] = useState(false);

  return (
    <section style={{ border: "1px solid #ddd", padding: 16 }}>
      <h2>Leader Outcomes Dashboard</h2>
      <p>Released: Product A Feature X, Demo Customer ABC</p>
      <h3>Upcoming (90 days)</h3>
      <ul>
        {upcoming.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div>
        Scenario: Move New Integration to P0 -> Product A release +2 weeks, Team
        B utilization 105%.
      </div>
      <button type="button" onClick={() => setScenarioApplied((v) => !v)}>
        {scenarioApplied ? "Cancel" : "Apply"} Change
      </button>
    </section>
  );
}
