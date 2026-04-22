import { Injectable } from "@nestjs/common";
import {
  ForecastEngine,
  type ForecastNode,
} from "./engine/forecast-engine.js";

type ForecastImpact = {
  workItemId: string;
  previousDate: string;
  projectedDate: string;
  deltaDays: number;
};

@Injectable()
export class ForecastService {
  private readonly engine = new ForecastEngine();

  simulatePriorityChange(workItemId: string, newPriority: number) {
    const impact: ForecastImpact[] = [
      {
        workItemId,
        previousDate: "2026-05-15",
        projectedDate: "2026-05-11",
        deltaDays: -4,
      },
      {
        workItemId: "dependent-milestone",
        previousDate: "2026-05-22",
        projectedDate: "2026-05-19",
        deltaDays: -3,
      },
    ];

    return {
      action: "reprioritize",
      newPriority,
      impact,
      confidence: "medium",
      reason: "Current simulation uses capacity-weighted placeholder logic",
    };
  }

  recalculateForecast(args: {
    estimateHours: number;
    allocationPercent: number;
    capacityHoursPerDay: number;
    dependencyDelayDays?: number;
  }) {
    const node: ForecastNode = {
      id: "work-item-live",
      kind: "work_item",
      estimateHours: args.estimateHours,
      allocationPercent: args.allocationPercent,
      capacityHoursPerDay: args.capacityHoursPerDay,
      dependencyDelayDays: args.dependencyDelayDays ?? 0,
      baselineDate: new Date(),
    };
    return this.engine.computeNode(node);
  }

  cascadeRecalculate(nodes: ForecastNode[]) {
    return this.engine.cascade(nodes);
  }
}
