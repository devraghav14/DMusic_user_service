import mongoose from "mongoose";

export const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI!;
if (!mongoUri) throw new Error("MONGO_URI not defined");

mongoose.connect(mongoUri, {
   tls: true,                        
  tlsAllowInvalidCertificates: false,
  serverSelectionTimeoutMS: 5000    
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));
}