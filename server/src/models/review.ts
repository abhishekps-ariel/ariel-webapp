import { Schema, model, Document, Types } from "mongoose";

export interface IReview extends Document {
  user: Types.ObjectId; // reference to User
  review: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const reviewSchema = new Schema<IReview>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    review: { type: String, required: true },
  },
  { timestamps: true }
);

const ReviewModel = model<IReview>("Review", reviewSchema);
export default ReviewModel;
