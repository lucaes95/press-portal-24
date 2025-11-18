// app/login/action.ts (o dove ce l'hai tu)
"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { findUserByEmail } from "@/lib/users";

export type FormState = {
  message: string;
  error: string;
};

export const loginAction = async (
  prevState: FormState,
  formData: FormData
): Promise<FormState> => {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { message: "", error: "Email and password are required" };
  }

  const user = await findUserByEmail(email);
  if (!user) {
    return { message: "", error: "Invalid credentials" };
  }

  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    return { message: "", error: "Invalid credentials" };
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return {
      message: "",
      error: "Server configuration error (JWT_SECRET missing)",
    };
  }

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
    },
    secret,
    { expiresIn: "7d" }
  );

  const cookieStore = cookies();
  cookieStore.set("auth", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  // se tutto va bene, redirect alla home
  redirect("/");

  // questa riga in pratica non verrà mai eseguita,
  // ma serve per soddisfare il tipo Promise<FormState>
  return { message: "", error: "" };
};

