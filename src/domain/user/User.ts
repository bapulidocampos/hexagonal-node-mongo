import { UserEmail } from "./UserEmail.js";

export interface UserProps {
  id: string;
  name: string;
  email: UserEmail;
  createdAt: Date;
}

export type UserPrimitives = {
  id: string;
  name: string;
  email: string;
  createdAt: string | Date;
};

export class User {
  private constructor(private props: UserProps) {}

  static createNew(params: { id: string; name: string; email: string }): User {
    if (!params.name?.trim()) throw new Error("Nombre requerido");
    return new User({
      id: params.id,
      name: params.name.trim(),
      email: UserEmail.create(params.email),
      createdAt: new Date()
    });
  }

  static rehydrate(props: UserProps): User {
    return new User(props);
  }

  toPrimitives() {
    return {
      id: this.props.id,
      name: this.props.name,
      email: this.props.email.value,
      createdAt: this.props.createdAt
    };
  }

  static fromPrimitives(p: UserPrimitives): User {
    return new User({
      id: p.id,
      name: String(p.name).trim(),
      email: UserEmail.create(p.email), // si no quieres validar aquí, crea un UserEmail.rehydrate(...)
      createdAt: p.createdAt instanceof Date ? p.createdAt : new Date(p.createdAt),
    });
  }
}
