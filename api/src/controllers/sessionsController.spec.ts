import { beforeEach, describe, expect, it, vi } from "vitest";
import { SessionController } from "./sessionsController";

const executeMock = vi.fn();

vi.mock("@/useCases/userUseCases/AuthUserUseCase", () => ({
  AuthUserUseCase: class {
    execute = executeMock;
  },
}));

describe("SessionController", () => {
  let controller: SessionController;
  let req: any;
  let res: any;

  beforeEach(() => {
    controller = new SessionController();
    req = {
      body: {
        email: "user@example.com",
        password: "123456",
      },
    };
    res = {
      json: vi.fn(),
    };
    executeMock.mockReset();
  });

  it("should authenticate a user and return the auth response", async () => {
    const authResponse = {
      token: "test-token",
      user: {
        id: "user-1",
        name: "Example User",
        email: "user@example.com",
      },
    };

    executeMock.mockResolvedValue(authResponse);

    await controller.create(req, res);

    expect(executeMock).toHaveBeenCalledWith({
      email: "user@example.com",
      password: "123456",
    });
    expect(res.json).toHaveBeenCalledWith(authResponse);
  });
});
