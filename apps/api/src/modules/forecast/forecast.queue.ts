import { Queue } from "bullmq";

export const forecastQueue = new Queue("forecast-recalculation", {
  connection: {
    host: "127.0.0.1",
    port: 6379,
  },
});

export async function enqueueForecastRecalc(payload: unknown) {
  await forecastQueue.add("cascade-recalculation", payload);
}
