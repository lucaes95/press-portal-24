"use server";

import { db } from "@/utils/mysql";
import bcrypt from "bcryptjs";
import { getCurrentUser } from "@/lib/auth";

export type FormState = {
  message: string;
  error: string;
};

export const changePasswordAction = async (
  prevState: FormState,
  formData: FormData
) => {
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirm-password") as string;

  if (!password || password.trim().length < 6) {
    return { message: "", error: "Password must be at least 6 characters" };
  }

  if (password !== confirmPassword) {
    return { message: "", error: "Password is different" };
  }

  // 🔐 Recuperiamo l’utente dal cookie JWT
  const user = await getCurrentUser();

  if (!user) {
    return { message: "", error: "User not authenticated" };
  }

  // 🔒 Creiamo il nuovo hash
  const newHash = await bcrypt.hash(password, 10);

  try {
    // 🔄 Aggiorniamo la password nel DB
    await db.query(
      "UPDATE Users SET password_hash = ? WHERE id = ?",
      [newHash, user.id]
    );

    return { message: "Password updated successfully", error: "" };

   } catch (err: unknown) {
  console.error("Error updating password:", err);

  let errorMessage = "Database error updating password";

  if (err instanceof Error) {
    errorMessage = err.message;
  }

  return { message: "", error: errorMessage };
}

};
