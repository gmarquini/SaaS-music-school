import { beforeEach, describe, expect, it } from "vitest";
import { CreateSchoolUseCase } from "./create-school-use-case";
import { InMemorySchoolRepository } from "@/repositories/in-memory-repository/in-memory-school-repository";
import { AppError } from "@/utils/AppError";

describe("CreateSchoolUseCase", () => {
  let repository: InMemorySchoolRepository;
  let sut: CreateSchoolUseCase;

  beforeEach(() => {
    repository = new InMemorySchoolRepository();
    sut = new CreateSchoolUseCase(repository);
  });

  it("should create a school successfully", async () => {
    const school = await sut.execute({
      name: "Music Academy",
      rooms: ["Room A", "Room B"],
      userId: "user-1",
    });

    expect(school.id).toEqual(expect.any(String));
    expect(school.name).toBe("Music Academy");
    expect(school.rooms).toEqual(["Room A", "Room B"]);

    const foundSchool = await repository.findByNameForUser(
      "Music Academy",
      "user-1",
    );

    expect(foundSchool).not.toBeNull();
    expect(foundSchool?.id).toBe(school.id);
  });

  it("should throw an error when the school name already exists for the same user", async () => {
    await sut.execute({
      name: "Music Academy",
      rooms: ["Room A"],
      userId: "user-1",
    });

    await expect(
      sut.execute({
        name: "Music Academy",
        rooms: ["Room B"],
        userId: "user-1",
      }),
    ).rejects.toThrow(AppError);
  });

  it("should allow the same school name for a different user", async () => {
    await sut.execute({
      name: "Music Academy",
      rooms: ["Room A"],
      userId: "user-1",
    });

    const secondSchool = await sut.execute({
      name: "Music Academy",
      rooms: ["Room B"],
      userId: "user-2",
    });

    expect(secondSchool).toBeDefined();
    expect(secondSchool.id).toEqual(expect.any(String));
    expect(secondSchool.rooms).toEqual(["Room B"]);
  });
});
