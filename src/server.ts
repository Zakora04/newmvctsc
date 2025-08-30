import express, { Express } from "express";
import "dotenv/config";
import { userRouter } from "./routes/userRoutes";
import { connectDB } from "./config/db";

const app: Express = express();
const PORT = process.env.PORT;
connectDB;

app.use(express.json());
app.use("/api", userRouter);

app.listen(PORT, () => {
  console.log(`Our Port is here http://localhost:${PORT}`);
});