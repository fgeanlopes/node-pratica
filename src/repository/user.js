import User from "../models/user";

export async function createUserRepository(data) {
  const user = await User.create(data);
  return user.toJSON();
}
