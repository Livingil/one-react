import type { User } from "./types";

export const fetchUser = async (USERID: number): Promise<User> => {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${USERID}`
    );

    if (!response.ok) {
      throw new Error("Network response is not ok");
    }

    return response.json();
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : "Fatal error");
  }
};
