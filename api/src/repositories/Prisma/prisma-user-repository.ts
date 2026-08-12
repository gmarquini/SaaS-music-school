import { User } from "@/entities/User";
import { UserRepository } from "../user-repository";
import { prisma } from "@/database/prisma";
import { PrismaUserMapper } from "@/mappers/user-mapper";
import { UpdateUserDTO } from "@/types/UpdateUserDTO";

export class PrismaUserRepository implements UserRepository {
  async create(user: User): Promise<User> {
    const raw = await prisma.user.create({
      data: PrismaUserMapper.toPrisma(user),
    });

    return PrismaUserMapper.toDomain(raw);
  }
  async findByEmail(email: string): Promise<User | null> {
    const raw = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!raw) {
      return null;
    }

    return PrismaUserMapper.toDomain(raw);
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    return user ? PrismaUserMapper.toDomain(user) : null;
  }
  async update(id: string, data: UpdateUserDTO): Promise<User> {
    const user = await prisma.user.update({
      where: {
        id,
      },
      data: {
        ...data,
      },
    });

    return PrismaUserMapper.toDomain(user);
  }
}
