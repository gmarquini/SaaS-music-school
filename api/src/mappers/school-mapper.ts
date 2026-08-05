import { School } from "@/entities/School";

export class PrismaSchoolMapper {
  static toDomain(raw: any): School {
    return new School(
      {
        name: raw.name,
        rooms: raw.rooms,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id,
    );
  }

  static toPrisma(school: School) {
    return {
      id: school.id,
      name: school.name,
      rooms: school.rooms,
      createdAt: school.createdAt,
      updatedAt: school.updatedAt,
    };
  }
}
