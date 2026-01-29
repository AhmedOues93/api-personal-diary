
import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./src/database.js";
import chalk from "chalk";
import entriesRouter from "./routes/entries.js";

dotenv.config();

// Express config
const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use("/api/entries", entriesRouter);

// Start server
async function start() {
  try {
    const con = await connectDB();
    console.log(chalk.green.bold(" MongoDB connected successfully"));
    console.log(chalk.blue(`Host: ${con.connection.host}`));
    console.log(chalk.yellow.bold(` Server running on port ${PORT}`));
    console.log(chalk.cyan(" Welcome to the Diary MERN backend!"));
    app.listen(PORT);
  } catch (err) {
    console.log(chalk.red.bold(" MongoDB connection failed"));
    console.log(chalk.red(err));
    process.exit(1);
  }
}

start();

export default app;
