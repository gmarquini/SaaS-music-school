import { School } from "@/entities/School";
import { UpdateSchoolDTO } from "@/useCases/schoolUseCases/UpdateSchoolUseCase";

export abstract class SchoolRepository {
  abstract create(school: School, userId: string): Promise<School>;
  abstract findByName(name: string): Promise<School | null>;
  abstract findByNameForUser(
    name: string,
    userId: string,
  ): Promise<School | null>;
  abstract update(
    schoolId: string,
    userId: string,
    { name, rooms }: UpdateSchoolDTO,
  ): Promise<School | null>;
}
