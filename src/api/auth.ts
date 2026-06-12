import type { User } from "../types";
const BASE_URL = import.meta.env.VITE_API_URL;

export interface AuthResponse {
  token: string;
  user: User;
}
export async function login(
  email: string,
  password: string,
): Promise<AuthResponse> {
  try {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      throw new Error("Something went wrong. Please try again");
    }
    const data = (await res.json()) as AuthResponse;
    return data;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Unknown error");
  }
}
export async function register(
  email: string,
  password: string,
): Promise<AuthResponse> {
  try {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      throw new Error("Something went wrong. Please try again");
    }
    const data = (await res.json()) as AuthResponse;
    return data;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error("Unknown error");
  }
}
