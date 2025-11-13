import { Request, Response } from "express";
import { MovieModel } from "../models/MovieModel";
import { MovieRepository } from "../repositories/MovieRepository";

export const movieRepo = new MovieRepository();

export class MovieController {
  static getAll(req: Request, res: Response) {
    res.json(movieRepo.getAll());
  }

  static create(req: Request, res: Response) {
    try {
      const payload = req.body as Omit<MovieModel, "id">;
      const created = movieRepo.create(payload);
      res.status(201).json(created);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }
}
