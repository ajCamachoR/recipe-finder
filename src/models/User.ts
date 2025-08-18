import { IUser } from "@/types/user";
import mongoose, { Schema, model, models, Document } from "mongoose";

// Define User schema
const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    resetToken: { type: String },
    resetTokenExpiry: { type: Date },
  },
  { timestamps: true }
);

// Reuse existing model if it exists (important in Next.js)
export const User = models.User<IUser> || model<IUser>("User", UserSchema);
