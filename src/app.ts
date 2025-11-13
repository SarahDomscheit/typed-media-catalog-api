import express, { Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
import { MovieRepository } from "./repositories/MovieRepository";
import { SeriesRepository } from "./repositories/SeriesRepository";
import { MovieModel } from "./models/MovieModel";
import { movieRouter } from "./routes/movieRoutes";

const app = express();
const PORT = process.env.PORT || 5500;

// middleware
app.use(cors());
app.use(express.json());

export const seriesRepo = new SeriesRepository();

app.use("/movies", movieRouter);

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
