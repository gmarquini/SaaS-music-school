import { User } from "@/entities/User";
import { UserRepository } from "../user-repository";
import { prisma } from "@/database/prisma";

export class PrismaUserRepository implements UserRepository {
  create(user: User): Promise<User | null> {
    prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
      },
    });

    return Promise.resolve(user);
  }
  findByEmail(email: string): Promise<User | null> {
    const user = prisma.user.findUnique({
      where: {
        email,
      },
    });

    return { user };
  }

  findById(id: string): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
  update(id: string, data: Partial<User>): Promise<User | null> {
    throw new Error("Method not implemented.");
  }
}
