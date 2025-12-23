import type { UsersResponse } from "../types/user";

export const fetchUsers = async (
  page: number,
): Promise<UsersResponse> => {
  const response = await fetch(
    `https://randomuser.me/api/?page=${page}&results=5`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};
