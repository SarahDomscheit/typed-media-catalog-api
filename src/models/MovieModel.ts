import { EntityModel } from "../types/contracts";

export interface MovieModel extends EntityModel {
  title: string;
  runtimeMinutes: number;
  director: string;
  releaseYear: number;
}
