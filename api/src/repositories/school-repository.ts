import { School } from "@/entities/School";

export abstract class SchoolRepository {
  abstract create(school: School, userId: string): Promise<School>;
  abstract findByName(name: string): Promise<School | null>;
  abstract findByNameForUser(
    name: string,
    userId: string,
  ): Promise<School | null>;
  abstract update(id: string, data: Partial<School>): Promise<School | null>;
}
