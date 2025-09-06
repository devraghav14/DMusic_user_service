import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './connectToDB.js';
import userRouter from './route.js';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({
    origin : "https://dmusic.onrender.com",
    credentials : true,
}));

app.use("/api/v1", userRouter);

app.get("/", (req, res) => {
    res.json("Server is working");
})

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server is running on port no : ${port}`);
    connectDB();
});