import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BOOK =
  "https://app.iclosed.io/e/Bustem/book-a-free-brand-protection-strategy-call-2";
export const LOGIN = "https://app.bustem.com/login";
