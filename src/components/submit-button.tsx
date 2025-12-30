import { useFormStatus } from "react-dom";

export const SubmitButton = ({ locked }: { locked: boolean }) => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending || locked}>
      {pending ? "Logging in…" : "Login"}
    </button>
  );
};
