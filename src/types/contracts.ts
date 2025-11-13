export interface EntityModel {
  id: number;
  title: string;
}

export interface CatalogService<T extends EntityModel> {
  getAll(): T[];
  getbyId(id: number): T | undefined;
  create(payload: Omit<T, "id">): T;
}
