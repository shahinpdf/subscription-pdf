import * as bcrypt from 'bcrypt';

export async function hash(plain: string) {
  return bcrypt.hash(plain, 10);
}

export async function compare(plain: string, hashed: string) {
  return bcrypt.compare(plain, hashed);
}
