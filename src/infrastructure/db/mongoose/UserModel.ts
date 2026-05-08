import mongoose, { Schema } from "mongoose";

export interface UserDoc {
  _id: string;
  name: string;
  email: string;
  createdAt: Date;
}

const UserSchema = new Schema<UserDoc>(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    createdAt: { type: Date, required: true, default: () => new Date() }
  },
  { versionKey: false, collection: "users" }
);

export const UserModel: mongoose.Model<UserDoc> =
  mongoose.models.User || mongoose.model<UserDoc>("User", UserSchema);
