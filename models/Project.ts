import mongoose, { Schema, models, model } from "mongoose";

export interface IProject {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  imagePublicId: string;
  tags: string[];
  link: string;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 600 },
    imageUrl: { type: String, required: true },
    imagePublicId: { type: String, required: true },
    tags: { type: [String], default: [] },
    link: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default models.Project || model<IProject>("Project", ProjectSchema);
