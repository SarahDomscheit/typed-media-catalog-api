import { EntityModel } from "../types/contracts";

export interface SeriesModel extends EntityModel {
  totalSeasons: number;
  episodePerSeason: number;
  creator: string;
}
