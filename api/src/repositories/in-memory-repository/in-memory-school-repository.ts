import { School } from "@/entities/School";
import { SchoolRepository } from "../school-repository";

type Membership = {
  userId: string;
  schoolId: string;
  role: string;
};

export class InMemorySchoolRepository implements SchoolRepository {
  private schools: School[] = [];
  private memberships: Membership[] = [];

  async create(school: School, userId: string): Promise<School> {
    this.schools.push(school);
    this.memberships.push({
      userId,
      schoolId: school.id,
      role: "manager",
    });

    return school;
  }

  async findByName(name: string): Promise<School | null> {
    const school = this.schools.find((school) => school.name === name);
    return school ?? null;
  }

  async findByNameForUser(
    name: string,
    userId: string,
  ): Promise<School | null> {
    const school = this.schools.find((school) => school.name === name);

    if (!school) {
      return null;
    }

    const membershipExists = this.memberships.some(
      (membership) =>
        membership.userId === userId &&
        membership.schoolId === school.id &&
        membership.role === "manager",
    );

    return membershipExists ? school : null;
  }

  async update(id: string, data: Partial<School>): Promise<School | null> {
    const schoolIndex = this.schools.findIndex((school) => school.id === id);
    if (schoolIndex === -1) {
      return null;
    }

    const currentSchool = this.schools[schoolIndex];
    const updatedSchool = new School(
      {
        name: data.name ?? currentSchool.name,
        rooms: data.rooms ?? currentSchool.rooms,
        createdAt: currentSchool.createdAt,
        updatedAt: new Date(),
      },
      currentSchool.id,
    );

    this.schools[schoolIndex] = updatedSchool;
    return updatedSchool;
  }
}
