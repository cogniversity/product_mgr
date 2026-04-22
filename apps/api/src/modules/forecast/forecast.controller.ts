import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { ForecastService } from "./forecast.service.js";
import type { CascadeForecastDto } from "./dto/cascade-forecast.dto.js";
import { enqueueForecastRecalc } from "./forecast.queue.js";
import { Roles, RolesGuard } from "../auth/roles.guard.js";

@Controller("forecast")
@UseGuards(RolesGuard)
export class ForecastController {
  constructor(private readonly forecastService: ForecastService) {}

  @Post("simulate")
  @Roles("PM", "LEADER")
  simulate(@Body() body: { workItemId: string; newPriority: number }) {
    return this.forecastService.simulatePriorityChange(
      body.workItemId,
      body.newPriority,
    );
  }

  @Post("cascade")
  @Roles("PM", "LEADER")
  cascade(@Body() body: CascadeForecastDto) {
    return this.forecastService.cascadeRecalculate(
      body.nodes.map((node) => ({
        ...node,
        baselineDate: new Date(node.baselineDate),
      })),
    );
  }

  @Post("cascade/async")
  @Roles("PM", "LEADER")
  async cascadeAsync(@Body() body: CascadeForecastDto) {
    await enqueueForecastRecalc(body);
    return { status: "queued" };
  }
}
