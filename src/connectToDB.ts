import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        mongoose.connect(process.env.MONGO_URI as string, {
            dbName: "Spotify",
        }
    );
     console.log("MongoDB database connected successfully.");
    } catch (error) {
        console.log(error);
    }
}