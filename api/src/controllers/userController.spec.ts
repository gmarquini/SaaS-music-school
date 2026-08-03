import { beforeEach, describe, expect, it, vi } from "vitest";
import { UserController } from "./userController";

const executeMock = vi.fn();

vi.mock("@/use-cases/user-use-cases/create-user-use-case", () => ({
  CreateUserUseCase: class {
    execute = executeMock;
  },
}));

describe("UserController", () => {
  let controller: UserController;
  let req: any;
  let res: any;

  beforeEach(() => {
    controller = new UserController();
    req = {
      body: {
        name: " Example User ",
        email: "user@example.com",
        password: "123456",
      },
    };
    res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
    };
    executeMock.mockReset();
  });

  it("should create a user and return status 201", async () => {
    const user = {
      id: "user-1",
      name: "Example User",
      email: "user@example.com",
    };

    executeMock.mockResolvedValue({ user });

    await controller.create(req, res);

    expect(executeMock).toHaveBeenCalledWith({
      name: "Example User",
      email: "user@example.com",
      password: "123456",
    });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ user: { user } });
  });
});
