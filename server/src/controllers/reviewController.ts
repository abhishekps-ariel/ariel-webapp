import { type Request, type Response } from "express";
import ReviewModel from "../models/review.js";

// GET 
export const getReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 3;
    const search = (req.query.search as string) || "";

    const query = search
      ? { username: { $regex: search, $options: "i" } }
      : {};

    const totalReviews = await ReviewModel.countDocuments(query);
    const totalPages = Math.ceil(totalReviews / limit);

    const reviews = await ReviewModel.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .populate({ path: "user", select: "name username email company" });

    res.json({ reviews, currentPage: page, totalPages });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// POST
export const createReview = async (req: Request, res: Response): Promise<void> => {
  try {
    const newReview = new ReviewModel({
      review: req.body.review,
      user: req.userId,
    });
    await newReview.save();
    const populated = await newReview.populate({ path: "user", select: "name username email company" });
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

// DELETE a review by ID
export const deleteReview = async (req: Request, res: Response): Promise<void> => {
  try {
    await ReviewModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
