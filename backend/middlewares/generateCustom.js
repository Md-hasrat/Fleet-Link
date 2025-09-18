import mongoose from "mongoose";

export async function generateCustomId(modelName, prefix, length = 5) {
  const count = await mongoose.model(modelName).countDocuments();
  return `${prefix}-${String(count + 1).padStart(length, "0")}`;
}