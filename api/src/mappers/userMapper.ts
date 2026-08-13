import { User } from "@/entities/User";

export class PrismaUserMapper {
  static toDomain(raw: any): User {
    return new User(
      {
        name: raw.name,
        email: raw.email,
        password: raw.password,
        subscriptionPlan: raw.subscriptionPlan,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
      },
      raw.id,
    );
  }

  static toPrisma(user: User) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      subscriptionPlan: user.subscriptionPlan,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
