export interface DBMirationRepository {
  // findUser(id: string): Promise<User>;
  runMigration(): Promise<any>;
}
