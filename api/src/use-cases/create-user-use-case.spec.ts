import { beforeEach, describe, expect, it } from "vitest";
import { CreateUserUseCase } from "./create-user-use-case";
import { InMemoryUserRepository } from "../repositories/in-memory-repository/in-memory-user-repository";
import { AppError } from "../utils/AppError";

describe("CreateUserUseCase", () => {
  let repository: InMemoryUserRepository;
  let sut: CreateUserUseCase;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    sut = new CreateUserUseCase(repository);
  });

  it("should create a new user successfully", async () => {
    const { user } = await sut.execute({
      name: "Example User",
      email: "user@example.com",
      password: "123456",
    });

    expect(user.id).toEqual(expect.any(String));
    expect(user.name).toBe("Example User");
    expect(user.email).toBe("user@example.com");

    const storedUser = await repository.findByEmail("user@example.com");
    expect(storedUser).not.toBeNull();
  });

  it("should throw an error when email already exists", async () => {
    await sut.execute({
      name: "Example User",
      email: "user@example.com",
      password: "123456",
    });

    await expect(
      sut.execute({
        name: "Example User 2",
        email: "user@example.com",
        password: "654321",
      }),
    ).rejects.toThrow(AppError);
  });
});
