export interface User {
  id: number;
  name: string;
}

type UserApi = {
  getUser(id: number): Promise<{ name: string }>;
};

export function createUser(name: string): User {
  return {
    id: 1,
    name,
  };
}

export async function getUserName(userId: number): Promise<string> {
  const answer = await fetch(`/api/users/${userId}`);

  const user = await answer.json();
  return user.name;
}

export function createUserService(api: UserApi) {
  return {
    async getUserName(id: number): Promise<string> {
      const user = await api.getUser(id);
      return user.name;
    },
  };
}
