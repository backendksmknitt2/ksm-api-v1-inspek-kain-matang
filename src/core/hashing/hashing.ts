// import * as argon2 from 'argon2';

// export async function hashPassword(password: string) {
//   return argon2.hash(password);
// }

// export async function comparePassword(password: string, hashedPassword: string) {
//   return argon2.verify(hashedPassword, password);
// }

// import * as bcrypt from 'bcrypt';

// export async function hashPassword(password: string) {
//   const salt = await bcrypt.genSalt();
//   return bcrypt.hash(password, salt);
// }

// export async function comparePassword(password: string, hashedPassword: string) {
//   return await bcrypt.compare(password, hashedPassword);
// }
