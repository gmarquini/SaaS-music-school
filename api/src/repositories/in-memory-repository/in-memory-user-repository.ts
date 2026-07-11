import { User } from "./../../entities/User";
import { UserRepository } from "../user-repository";

export class InMemoryUserRepository implements UserRepository {
  private repository: User[] = [];

  async create(user: User): Promise<User> {
    this.repository.push(user);
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = this.repository.find((user) => user.email === email);
    return user || null;
  }

  async findById(id: string): Promise<User | null> {
    const user = this.repository.find((user) => user.id === id);
    return user || null;
  }

  async update(id: string, data: Partial<User>): Promise<User | null> {
    return Promise.resolve(null); // deixar vazio por enquanto
  }
}
