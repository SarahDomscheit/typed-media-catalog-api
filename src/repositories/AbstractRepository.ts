import { CatalogService, EntityModel } from "../types/contracts";
import { generateRandomId } from "../utils/generateRandomId";

export abstract class AbstractRepository<T extends EntityModel>
  implements CatalogService<T>
{
  private data: T[] = [];

  protected serviceName: string;

  constructor(serviceName: string, initialData: T[] = []) {
    this.serviceName = serviceName;
    this.data = [...initialData];
  }

  public getAll(): T[] {
    return [...this.data];
  }

  public getbyId(id: number): T | undefined {
    return this.data.find((entity) => entity.id === id);
  }

  protected nextId(): number {
    const id = generateRandomId(6);
    console.log("Generated ID:", id);
    return id;
  }

  protected pushEntity(entity: T): T {
    this.data.push(entity);
    return entity;
  }

  public abstract create(payload: Omit<T, "id">): T;
}
