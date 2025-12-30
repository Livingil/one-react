import { Suspense, useActionState } from "react";
import { authAction, type LoginState } from "./api";
import { SubmitButton, Welcome } from "./components";
import "./LoginForm.module.css";

const initialState: LoginState = { status: "idle" };

export const LoginForm = () => {
  const [state, formAction] = useActionState(authAction, initialState);

  const success = state.status === "success";

  const error = state.status === "error";

  return (
    <>
      {error && <h1 style={{ color: "red" }}>Error {state.message}</h1>}
      {success && (
        <Suspense fallback="Loading user...">
          <Welcome />
        </Suspense>
      )}
      <form action={formAction}>
        <div>Email</div>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
          disabled={success}
        />
        <div>Password</div>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          required
          disabled={success}
        />
        <SubmitButton locked={success} />
        {success && (
          <button type="submit" name="intent" value="logout">
            Logout
          </button>
        )}
      </form>
    </>
  );
};
