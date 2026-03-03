import expess from "express";
import cors from "cors"
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import express from "express"
import connectDB from "./config/DB.js";
import authRoute from "./Routes/AuthRoutes.js";
import userRouter from "./Routes/UserRoutes.js";
import authMiddleware from "./middleware/authmiddleware.js";

const app = express();
dotenv.config();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use(expess.urlencoded({extended:true}))


app.get("/", (req, res) => {
    res.send("Hello World");
});
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/user",authMiddleware ,userRouter);

app.listen(process.env.PORT || 5000, async () => {
    await connectDB();
    console.log(`Server is running on port: http://localhost:${process.env.PORT || 5000}`);
}
)
