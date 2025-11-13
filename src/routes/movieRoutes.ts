import express from "express";
import { MovieController } from "../controller/movieController";

export const movieRouter = express.Router();

movieRouter.get("/", MovieController.getAll).post("/", MovieController.create);
