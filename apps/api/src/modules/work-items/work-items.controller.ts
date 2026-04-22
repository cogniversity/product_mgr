import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { z } from "zod";

const createWorkItemSchema = z.object({
  title: z.string().min(2),
  priority: z.number().min(0),
  estimateHours: z.number().min(1),
  assigneeId: z.string().optional(),
});

@Controller("work-items")
export class WorkItemsController {
  @Get()
  list() {
    return [];
  }

  @Post()
  create(@Body() body: unknown) {
    const parsed = createWorkItemSchema.parse(body);
    return { id: "placeholder-id", ...parsed };
  }

  @Post(":id/reprioritize")
  reprioritize(@Param("id") id: string, @Body() body: { priority: number }) {
    return { id, priority: body.priority, status: "queued_for_reforecast" };
  }
}
