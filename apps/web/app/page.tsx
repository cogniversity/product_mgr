import { LeaderDashboard } from "../components/leader-dashboard";
import { PmDashboard } from "../components/pm-dashboard";
import { ContributorDashboard } from "../components/contributor-dashboard";

export default function HomePage() {
  return (
    <main style={{ padding: 24, display: "grid", gap: 24 }}>
      <h1>Product Execution Platform MVP</h1>
      <PmDashboard />
      <ContributorDashboard />
      <LeaderDashboard />
    </main>
  );
}
