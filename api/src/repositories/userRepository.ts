import { User } from "@/entities/User";

export abstract class UserRepository {
  abstract create(user: User): Promise<User | null>;
  abstract findByEmail(email: string): Promise<User | null>;
  abstract findById(id: string): Promise<User | null>;
  abstract update(id: string, data: Partial<User>): Promise<User | null>;
}
