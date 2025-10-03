export interface IFooRepository {
  getAll(id: number): Promise<any>;
}
