import { twMerge } from "tailwind-merge";

type ClassValue = string | null | false | undefined;

export function cn(...inputs: ClassValue[]) {
	return twMerge(inputs.filter(Boolean).join(" "));
}
