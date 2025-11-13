import { MovieModel } from "../models/MovieModel";
import { AbstractRepository } from "./AbstractRepository";

export class MovieRepository extends AbstractRepository<MovieModel> {
  constructor() {
    super("Movies");
  }

  public create(payload: Omit<MovieModel, "id">): MovieModel {
    if (typeof payload.runtimeMinutes !== "number") {
      throw new Error("runtimeMinutes must be a number");
    }
    if (payload.runtimeMinutes < 40) {
      throw new Error("Movie runtime must be at least 40 minutes");
    }

    const newMovie: MovieModel = {
      id: this.nextId(),
      ...payload,
    };
    return this.pushEntity(newMovie);
  }
}
