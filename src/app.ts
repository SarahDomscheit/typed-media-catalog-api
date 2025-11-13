import express, { Request, Response } from "express";
import "dotenv/config";
import cors from "cors";
import { MovieRepository } from "./repositories/MovieRepository";
import { SeriesRepository } from "./repositories/SeriesRepository";
import { MovieModel } from "./models/MovieModel";

const app = express();
const PORT = process.env.PORT || 5500;

// middleware
app.use(cors());
app.use(express.json());

export const movieRepo = new MovieRepository();
export const seriesRepo = new SeriesRepository();

app.get("/movies", (req: Request, res: Response) => {
  const movies = movieRepo.getAll();
  res.json(movies);
});

app.post("/movies", (req: Request, res: Response) => {
  try {
    const payload = req.body as Omit<MovieModel, "id">;
    const created = movieRepo.create(payload);
    res.status(201).json(created);
  } catch (error: any) {
    res.status(400).json({ error: error?.message ?? "Unknown error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
