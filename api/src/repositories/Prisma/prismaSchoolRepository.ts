import { PrismaSchoolMapper } from "@/mappers/schoolMapper";
import { UpdateSchoolDTO } from "@/useCases/schoolUseCases/UpdateSchoolUseCase";
import { School } from "@/entities/School";
import { SchoolRepository } from "../schoolRepository";
import { prisma } from "@/database/prisma";

export class PrismaSchoolRepository implements SchoolRepository {
  async create(school: School, userId: string): Promise<School> {
    const createdSchool = await prisma.$transaction(async (tx) => {
      // Cria a escola
      const schoolRecord = await tx.school.create({
        data: {
          name: school.name,
          rooms: school.rooms,
        },
      });

      // Adiciona Membership

      await tx.membership.create({
        data: {
          userId,
          schoolId: schoolRecord.id,
          role: "manager",
        },
      });

      return schoolRecord;
    });

    return PrismaSchoolMapper.toDomain(createdSchool);
  }

  findByName(name: string): Promise<School | null> {
    throw new Error("Find by name not implemented.");
  }

  async findByNameForUser(
    name: string,
    userId: string,
  ): Promise<School | null> {
    const school = await prisma.school.findFirst({
      where: {
        name,
        memberships: {
          some: {
            userId,
            role: "manager",
          },
        },
      },
    });

    if (!school) {
      return null;
    }

    return PrismaSchoolMapper.toDomain(school);
  }
  async update(
    userId: string,
    schoolId: string,
    data: UpdateSchoolDTO,
  ): Promise<School | null> {
    const school = await prisma.school.findFirst({
      where: {
        id: schoolId,
        memberships: {
          some: {
            userId,
            role: "manager",
          },
        },
      },
    });

    if (!school) {
      return null;
    }

    const updatedSchool = await prisma.school.update({
      where: {
        id: school.id,
      },
      data: {
        name: data.name,
        rooms: data.rooms,
      },
    });

    return PrismaSchoolMapper.toDomain(updatedSchool);
  }
}
