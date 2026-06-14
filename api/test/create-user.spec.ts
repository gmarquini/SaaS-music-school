import { CreateUserUseCase } from "./../src/use-cases/create-user-use-case";
import { describe, it, expect, beforeEach } from "vitest";
import { InMemoryUserRepository } from "../src/repositories/in-memory-repository/in-memory-user-repository";

describe("CreateUserUseCase", () => {
  let repository: InMemoryUserRepository;
  let sut: CreateUserUseCase;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    sut = new CreateUserUseCase(repository);
  });

  it("should create a new user", async () => {
    const { user } = await sut.execute({
      name: "Fake Name",
      email: "fakename@example.com",
      password: "password123",
    });

    expect(user.id).toEqual(expect.any(String));
  });
});
