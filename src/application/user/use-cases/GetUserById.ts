import { UserRepository } from "../../../domain/user/UserRepository.js";

export interface GetUserByIdUseCase {
  execute(id: string): Promise<{ id: string; name: string; email: string; createdAt: Date }>;
}

export class GetUserByIdService implements GetUserByIdUseCase {
  constructor(private readonly userRepo: UserRepository) {}

  async execute(id: string) {
    const user = await this.userRepo.findById(id);
    if (!user) throw new Error("Usuario no encontrado");
    return user.toPrimitives();
  }
}
