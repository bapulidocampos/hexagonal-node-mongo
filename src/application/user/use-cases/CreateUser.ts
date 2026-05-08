import { CreateUserDTO } from "../dto/CreateUserDTO.js";
import { UserRepository } from "../../../domain/user/UserRepository.js";
import { User } from "../../../domain/user/User.js";

export interface CreateUserUseCase {
  execute(dto: CreateUserDTO): Promise<{ ok: true }>;
}

export class CreateUserService implements CreateUserUseCase {
  constructor(private readonly userRepo: UserRepository) {}

  async execute(dto: CreateUserDTO): Promise<{ ok: true }> {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) throw new Error("El email ya está registrado");

    const user = User.createNew(dto);
    await this.userRepo.save(user);
    return { ok: true };
  }
}
