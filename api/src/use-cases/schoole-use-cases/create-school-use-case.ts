import { AppError } from "@/utils/AppError";
import { School } from "@/entities/School";
import { SchoolRepository } from "@/repositories/school-repository";

export class CreateSchoolUseCase {
  private schoolRepository: SchoolRepository;

  constructor(schoolRepository: SchoolRepository) {
    this.schoolRepository = schoolRepository;
  }

  async execute({
    name,
    rooms,
    userId,
  }: {
    name: string;
    rooms: string[];
    userId: string;
  }) {
    // valida nome único para o mesmo usuário
    const schoolWithSameName = await this.schoolRepository.findByNameForUser(
      name,
      userId,
    );

    if (schoolWithSameName) {
      throw new AppError(
        "Já existe uma escola cadastrada com esse nome na sua conta.",
        409,
      );
    }

    const school = new School({
      name,
      rooms,
    });

    // Insere os dados no banco de dados
    return await this.schoolRepository.create(school, userId);
  }
}
