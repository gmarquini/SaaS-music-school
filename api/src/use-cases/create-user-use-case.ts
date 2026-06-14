import { AppError } from "./../utils/AppError";
import { hash } from "bcrypt";
import { User } from "./../entities/User";
import { UserRepository } from "../repositories/user-repository";

export class CreateUserUseCase {
  private userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async execute({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) {
    // valida e-mail único
    const UserWithSameEmail = await this.userRepository.findByEmail(email);

    if (UserWithSameEmail) {
      throw new AppError("Já existe um usuário com esse email.", 409);
    }

    // criptografa a senha
    const hashedPassword = await hash(password, 8);

    const user = new User({ name, email, password: hashedPassword });

    // Insere os dados no banco de dados
    await this.userRepository.create(user);

    return { user };
  }
}
