import { Router } from "express";
import * as commentControllers from "../controllers/commentControllers";
import { requireAuth } from "@clerk/express";

const router = Router();

router.post("/:productId", requireAuth, commentControllers.createComment);

router.delete("/:commentId", requireAuth, commentControllers.deleteComment);

export default router;
