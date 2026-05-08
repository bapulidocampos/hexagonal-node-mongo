import { UserRepository } from "../../domain/user/UserRepository.js";
import { User } from "../../domain/user/User.js";
import { UserModel } from "./mongoose/UserModel.js";

export class MongoUserRepository implements UserRepository {
  async save(user: User): Promise<void> {
    const u = user.toPrimitives();
    await UserModel.updateOne(
      { _id: u.id },
      { $set: { name: u.name, email: u.email, createdAt: u.createdAt } },
      { upsert: true }
    );
  }

  async findById(id: string): Promise<User | null> {
    console.log('findByIdRepository', id);
    const row = await UserModel.findById(id).lean().exec();
    console.log('row', typeof row);
    if (!row) return null;
    return User.fromPrimitives({
      id: row._id.toString(),
      name: row.name,
      email: row.email,
      createdAt: row.createdAt
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await UserModel.findOne({ email }).lean().exec();
    if (!row) return null;
    return User.fromPrimitives({
      id: row._id.toString(),
      name: row.name,
      email: row.email,
      createdAt: row.createdAt
    });
  }
}
