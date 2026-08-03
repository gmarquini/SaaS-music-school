import { beforeEach, describe, expect, it } from "vitest";
import { hash } from "bcrypt";
import { AuthUserUseCase } from "./auth-user-use-case";
import { InMemoryUserRepository } from "@/repositories/in-memory-repository/in-memory-user-repository";
import { User } from "@/entities/User";
import { AppError } from "@/utils/AppError";

describe("AuthUserUseCase", () => {
  let repository: InMemoryUserRepository;
  let sut: AuthUserUseCase;

  beforeEach(() => {
    repository = new InMemoryUserRepository();
    sut = new AuthUserUseCase(repository);
    process.env.JWT_SECRET = "test-secret";
  });

  it("should authenticate an user and return a token", async () => {
    const password = "123456";
    const hashedPassword = await hash(password, 6);

    const user = new User({
      name: "Example User",
      email: "user@example.com",
      password: hashedPassword,
    });

    await repository.create(user);

    const result = await sut.execute({
      email: "user@example.com",
      password,
    });

    expect(result.token).toEqual(expect.any(String));
    expect(result.user).toMatchObject({
      id: user.id,
      name: "Example User",
      email: "user@example.com",
    });
  });

  it("should throw an error when credentials are invalid", async () => {
    const hashedPassword = await hash("123456", 6);

    const user = new User({
      name: "Example User",
      email: "user@example.com",
      password: hashedPassword,
    });

    await repository.create(user);

    await expect(
      sut.execute({
        email: "user@example.com",
        password: "wrong-password",
      }),
    ).rejects.toThrow(AppError);
  });
});
