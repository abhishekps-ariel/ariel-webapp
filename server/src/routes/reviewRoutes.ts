import { Router } from "express";
import {
  getReviews,
  createReview,
  deleteReview,
} from "../controllers/reviewController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/", getReviews);
router.post("/", auth, createReview);
router.delete("/:id", auth, deleteReview);

export default router;
