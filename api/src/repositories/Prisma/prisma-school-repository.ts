import { PrismaSchoolMapper } from "./../../mappers/school-mapper";
import { School } from "@/entities/School";
import { SchoolRepository } from "../school-repository";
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
  update(id: string, data: Partial<School>): Promise<School | null> {
    throw new Error("Method not implemented.");
  }
}
