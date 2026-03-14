import type * as React from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "@/lib/utils";

const badgeVariants = tv({
	base: "inline-flex items-center gap-2 font-mono rounded-none",
	variants: {
		variant: {
			critical: "text-red-500 text-[13px] [&>[data-dot]]:bg-red-500",
			warning: "text-amber-500 text-[13px] [&>[data-dot]]:bg-amber-500",
			good: "text-emerald-500 text-[13px] [&>[data-dot]]:bg-emerald-500",
			verdict: "text-red-500 text-[13px] [&>[data-dot]]:bg-red-500",
		},
	},
	defaultVariants: {
		variant: "critical",
	},
});

type BadgeVariants = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, BadgeVariants {}

export function Badge({ className, variant, children, ...props }: BadgeProps) {
	return (
		<span className={cn(badgeVariants({ variant, className }))} {...props}>
			<span data-dot className="size-2 shrink-0 rounded-full" aria-hidden />
			{children}
		</span>
	);
}

export { badgeVariants };
