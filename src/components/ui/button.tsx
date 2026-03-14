import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "@/lib/utils";

const buttonVariants = tv({
	base: cn(
		"inline-flex items-center justify-center gap-2 font-mono",
		"rounded-none transition-colors",
		"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
		"focus-visible:ring-emerald-500 focus-visible:ring-offset-neutral-950",
		"disabled:cursor-not-allowed disabled:opacity-50",
	),
	variants: {
		variant: {
			primary:
				"bg-emerald-500 text-neutral-950 hover:bg-emerald-400 focus-visible:ring-emerald-500",
			secondary:
				"border border-neutral-800 bg-transparent text-neutral-50 hover:bg-neutral-800/50 focus-visible:ring-neutral-600",
			link: "border border-neutral-800 bg-transparent text-gray-500 hover:text-gray-400 hover:bg-neutral-800/30 focus-visible:ring-neutral-600",
			outline: "border border-neutral-700 bg-transparent text-neutral-50 hover:bg-neutral-800",
			ghost: "bg-transparent text-neutral-50 hover:bg-neutral-800/50",
			destructive: "bg-red-600 text-white hover:bg-red-500 focus-visible:ring-red-500",
		},
		size: {
			sm: "h-8 px-4 py-2 text-xs",
			md: "h-[38px] px-6 py-2.5 text-[13px] font-medium",
			lg: "h-11 px-6 py-2.5 text-sm font-medium",
			icon: "h-9 w-9 p-0",
		},
		fullWidth: {
			true: "w-full",
		},
	},
	compoundVariants: [{ variant: "link", class: "h-auto px-3 py-1.5 text-xs font-normal" }],
	defaultVariants: {
		variant: "primary",
		size: "md",
	},
});

type ButtonVariants = VariantProps<typeof buttonVariants>;

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		ButtonVariants {}

export function Button({ className, variant, size, fullWidth, ...props }: ButtonProps) {
	return (
		<button
			type={props.type ?? "button"}
			className={buttonVariants({ variant, size, fullWidth, className })}
			{...props}
		/>
	);
}

export { buttonVariants };
