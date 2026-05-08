export class UserEmail {
    private constructor(public readonly value: string) {}

    static create(value: string): UserEmail {
      const email = value?.trim().toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Email inválido");
      }
      return new UserEmail(email);
    }
  }
