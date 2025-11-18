"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logoutAction() {
  const cookieStore = cookies();

  cookieStore.set("auth", "", {
    path: "/",
    maxAge: 0,
  });

  redirect("/"); // questo lancia internamente NEXT_REDIRECT (normale)
}
