export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export type LoginState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success" };
