import { SchoolRepository } from "@/repositories/schoolRepository";
import { AppError } from "@/utils/AppError";
import { School } from "@/entities/School";

export interface UpdateSchoolDTO {
  name?: string;
  rooms?: string[];
}

export class UpdateSchoolUseCase {
  private schoolRepository: SchoolRepository;

  constructor(schoolRepository: SchoolRepository) {
    this.schoolRepository = schoolRepository;
  }

  async execute(
    userId: string,
    schoolId: string,
    { name, rooms }: UpdateSchoolDTO,
  ): Promise<School> {
    const school = await this.schoolRepository.update(userId, schoolId, {
      name,
      rooms,
    });

    if (!school) {
      throw new AppError("Escola não encontrada", 404);
    }

    return school;
  }
}
