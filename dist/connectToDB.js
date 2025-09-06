import mongoose from "mongoose";
export const connectDB = async () => {
    try {
        mongoose.connect(process.env.MONGO_URI, {
            dbName: "Spotify",
        });
        console.log("MongoDB database connected successfully.");
    }
    catch (error) {
        console.log(error);
    }
};
//# sourceMappingURL=connectToDB.js.map