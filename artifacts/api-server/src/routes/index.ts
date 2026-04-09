import { Router, type IRouter } from "express";
import healthRouter from "./health";
import adsRouter from "./ads";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adsRouter);

export default router;
