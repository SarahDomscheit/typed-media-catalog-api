import { SeriesModel } from "../models/SeriesModel";
import { AbstractRepository } from "./AbstractRepository";

export class SeriesRepository extends AbstractRepository<SeriesModel> {
  constructor() {
    super("Series");
  }

  public create(payload: Omit<SeriesModel, "id">): SeriesModel {
    if (
      typeof payload.totalSeasons !== "number" ||
      !Number.isInteger(payload.totalSeasons)
    ) {
      throw new Error("totalSeasons must be an integer.");
    }
    if (payload.totalSeasons <= 0) {
      throw new Error("totalSeasons must be an positive integer.");
    }
    const newSeries: SeriesModel = {
      id: this.nextId(),
      ...payload,
    };
    return this.pushEntity(newSeries);
  }
}
