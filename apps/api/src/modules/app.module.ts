import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { HealthController } from "./health/health.controller.js";
import { ForecastController } from "./forecast/forecast.controller.js";
import { ForecastService } from "./forecast/forecast.service.js";
import { WorkItemsController } from "./work-items/work-items.controller.js";
import { RolesGuard } from "./auth/roles.guard.js";

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  controllers: [HealthController, ForecastController, WorkItemsController],
  providers: [ForecastService, RolesGuard],
})
export class AppModule {}
