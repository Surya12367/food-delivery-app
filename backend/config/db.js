import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://suryaprakash:1022005@cluster0.ahcqxjf.mongodb.net/food-del"
    )
    .then(() => console.log("DB connected"));
};
