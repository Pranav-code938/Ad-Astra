import { Router, type IRouter } from "express";
import {
  GetAdMetricsResponse,
  AnalyzeAdsBody,
  AnalyzeAdsResponse,
  SimulateNextDayBody,
  SimulateNextDayResponse,
} from "@workspace/api-zod";
import {
  getMetrics,
  runRuleEngine,
  computeHealthStatus,
  generateInsight,
  simulateNextDay,
} from "../lib/adEngine.js";

const router: IRouter = Router();

router.get("/ads/metrics", async (_req, res): Promise<void> => {
  const metrics = getMetrics();
  res.json(GetAdMetricsResponse.parse({ metrics }));
});

router.post("/ads/analyze", async (req, res): Promise<void> => {
  const parsed = AnalyzeAdsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const metrics = getMetrics();
  const config = parsed.data;
  const flags = runRuleEngine(metrics, config);
  const healthStatus = computeHealthStatus(flags);
  const { insight, recommendedActions } = generateInsight(flags, metrics, config);

  res.json(
    AnalyzeAdsResponse.parse({
      metrics,
      flags,
      healthStatus,
      insight,
      recommendedActions,
    }),
  );
});

router.post("/ads/simulate", async (req, res): Promise<void> => {
  const parsed = SimulateNextDayBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const metrics = simulateNextDay();
  const config = parsed.data;
  const flags = runRuleEngine(metrics, config);
  const healthStatus = computeHealthStatus(flags);
  const { insight, recommendedActions } = generateInsight(flags, metrics, config);

  res.json(
    SimulateNextDayResponse.parse({
      metrics,
      flags,
      healthStatus,
      insight,
      recommendedActions,
    }),
  );
});

export default router;
