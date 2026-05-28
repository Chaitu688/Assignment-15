import mongoose from "mongoose";

const connectDb = async () => {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => console.log("Database has been connected"))
    .catch((error) => console.log("ERROR " + error.message));
};

export { connectDb };
