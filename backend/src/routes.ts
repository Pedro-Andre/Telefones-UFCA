import { Router } from "express";
import { getPhones } from "./controllers/phones-controller";

const router = Router();

router.get("/telefones", getPhones);

export default router;
