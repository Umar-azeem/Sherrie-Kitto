import mongoose, { Schema, models, model } from "mongoose";

export type ReviewDoc = {
  name: string;
  cityState: string;
  email: string;
  rating: number;
  comment: string;
  createdAt: Date;
};

const ReviewSchema = new Schema<ReviewDoc>(
  {
    name: { type: String, required: true, trim: true },
    cityState: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 1000 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Review = models.Review || model<ReviewDoc>("Review", ReviewSchema);