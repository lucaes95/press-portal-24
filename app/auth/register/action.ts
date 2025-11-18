"use server";

import { createUser } from "@/lib/users";

export type FormState = {
  message: string;
  error: string;
};

export const registerAction = async (
  prevState: FormState,
  formData: FormData
): Promise<FormState> => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirm-password") as string;
  const name = (formData.get("name") as string) || undefined; // opzionale

  // --- VALIDAZIONI ---
  if (!email || !password || !confirmPassword) {
    return { message: "", error: "All fields are required" };
  }

  if (password !== confirmPassword) {
    return { message: "", error: "Password is different" };
  }

  if (password.length < 6) {
    return { message: "", error: "Password must be at least 6 characters" };
  }

  try {
    // --- CREA UTENTE NEL DB ---
    await createUser(email, password, name);

    return { message: "Registration completed successfully", error: "" };
  } catch (err: unknown) {
    if (err instanceof Error) {
      return { message: "", error: err.message };
    }
    return { message: "", error: "Unknown registration error" };
  }
};
