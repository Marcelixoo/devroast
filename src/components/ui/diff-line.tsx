import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "@/lib/utils";

const diffLineVariants = tv({
	base: "flex items-center gap-2 font-mono text-[13px] font-normal py-2 px-4 rounded-none",
	variants: {
		variant: {
			removed:
				"bg-[#1A0A0A] text-red-500 [&>[data-prefix]]:text-red-500 [&>[data-code]]:text-gray-500",
			added: "bg-[#0A1A0F] [&>[data-prefix]]:text-emerald-500 [&>[data-code]]:text-neutral-50",
			context: "bg-transparent [&>[data-prefix]]:text-gray-600 [&>[data-code]]:text-gray-500",
		},
	},
	defaultVariants: {
		variant: "context",
	},
});

type DiffLineVariants = VariantProps<typeof diffLineVariants>;

export interface DiffLineProps extends React.HTMLAttributes<HTMLDivElement>, DiffLineVariants {
	/** Prefix character: "-", "+", or " " */
	prefix: "-" | "+" | " ";
	/** Line content (code text) */
	children: React.ReactNode;
}

export function DiffLine({ className, variant, prefix, children, ...props }: DiffLineProps) {
	const prefixChar = prefix;
	const variantFromPrefix: DiffLineProps["variant"] =
		variant ?? (prefixChar === "-" ? "removed" : prefixChar === "+" ? "added" : "context");

	return (
		<div className={cn(diffLineVariants({ variant: variantFromPrefix }), className)} {...props}>
			<span data-prefix className="shrink-0">
				{prefixChar}
			</span>
			<span data-code>{children}</span>
		</div>
	);
}

export { diffLineVariants };
