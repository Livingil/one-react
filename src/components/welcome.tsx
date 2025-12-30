import { use } from "react";
import { fetchUser } from "../api";

const userPromise = fetchUser(1);

export const Welcome = () => {
  const user = use(userPromise);
  return <h1>Welcome back, {user.name}</h1>;
};
