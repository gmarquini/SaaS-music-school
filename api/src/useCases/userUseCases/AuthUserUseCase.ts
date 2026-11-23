import { AppError } from "@/utils/AppError";
import { compare } from "bcrypt";
import { sign } from "jsonwebtoken";
import { AuthUserDTO } from "@/types/AuthUserDTO";
import { UserRepository } from "@/repositories/userRepository";

export class AuthUserUseCase {
  private userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async execute({ email, password }: AuthUserDTO) {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new AppError("Invalid email or password");
    }

    const isPasswordValid = await compare(password, user.password);

    if (!isPasswordValid) {
      throw new AppError("Invalid email or password");
    }

    if (!process.env.JWT_SECRET) {
      throw new AppError("Internal authentication error", 500);
    }

    const secret = process.env.JWT_SECRET;

    const token = sign({}, secret, {
      subject: user.id,
      expiresIn: "30d",
    });

    return { token, user: user.toJSON() };
  }
}
