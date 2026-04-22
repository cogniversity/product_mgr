export type EntityKind = "work_item" | "milestone" | "release" | "initiative";

export type ForecastNode = {
  id: string;
  kind: EntityKind;
  estimateHours: number;
  allocationPercent: number;
  capacityHoursPerDay: number;
  dependencyDelayDays: number;
  baselineDate: Date;
};

export type ForecastCascadeResult = {
  entityId: string;
  entityKind: EntityKind;
  projectedDate: Date;
  deltaDays: number;
  confidence: "high" | "medium" | "at_risk";
};

export class ForecastEngine {
  computeNode(node: ForecastNode): ForecastCascadeResult {
    const effectiveHoursPerDay =
      node.capacityHoursPerDay * (node.allocationPercent / 100);
    const totalDays =
      node.estimateHours / Math.max(effectiveHoursPerDay, 0.1) +
      node.dependencyDelayDays;
    const rounded = Math.ceil(totalDays);

    const projectedDate = new Date(node.baselineDate);
    projectedDate.setDate(projectedDate.getDate() + rounded);

    return {
      entityId: node.id,
      entityKind: node.kind,
      projectedDate,
      deltaDays: rounded,
      confidence: this.computeConfidence(node.allocationPercent, node.dependencyDelayDays),
    };
  }

  cascade(nodes: ForecastNode[]): ForecastCascadeResult[] {
    return nodes.map((node) => this.computeNode(node));
  }

  private computeConfidence(
    allocationPercent: number,
    dependencyDelayDays: number,
  ): "high" | "medium" | "at_risk" {
    if (allocationPercent >= 85 && dependencyDelayDays <= 1) return "high";
    if (allocationPercent >= 55 && dependencyDelayDays <= 4) return "medium";
    return "at_risk";
  }
}
