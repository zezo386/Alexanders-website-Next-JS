"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function Login(email: string, password: string) {
  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard",
    });
    return { message: "Redirecting" };
  }
  catch (e) {
    if (isRedirectError(e)) throw e;

    if (e instanceof AuthError) {
      return { error: "Invalid credentials" };
    }
    return { error: "Something went wrong" };
  }
}