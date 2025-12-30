import type { LoginState } from "./types";

export const authAction = async (
  _: LoginState,
  formData: FormData
): Promise<LoginState> => {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const intent = String(formData.get("intent") ?? "");

  if (intent === "logout") {
    return { status: "idle" };
  }

  try {
    const isEmailLike =
      email.includes("@") && email.includes(".") && email.length > 6;

    if (!isEmailLike || password.length < 6) {
      return { status: "error", message: "Invalid email or password" };
    }

    return { status: "success" };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Invalid email or password",
    };
  }
};
