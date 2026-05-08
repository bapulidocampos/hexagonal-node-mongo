import { MongoUserRepository } from "../infrastructure/db/MongoUserRepository.js";
import { CreateUserService } from "../application/user/use-cases/CreateUser.js";
import { GetUserByIdService } from "../application/user/use-cases/GetUserById.js";
import { UserController } from "../infrastructure/http/express/UserController.js";

export function buildContainer() {
  const userRepo = new MongoUserRepository();

  const createUser = new CreateUserService(userRepo);
  const getUserById = new GetUserByIdService(userRepo);

  const userController = new UserController(createUser, getUserById);

  return { userController };
}
