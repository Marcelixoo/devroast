"use client";

import { Switch } from "@base-ui/react/switch";
import type * as React from "react";
import { tv } from "tailwind-variants";

import { cn } from "@/lib/utils";

const toggleVariants = tv({
	slots: {
		root: cn(
			"inline-flex items-center rounded-[11px] p-[3px] w-10 h-[22px]",
			"transition-[color,background-color] cursor-pointer border-0",
			"justify-start data-[checked]:justify-end",
			"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950",
			"data-[checked]:bg-emerald-500 data-[unchecked]:bg-neutral-800",
		),
		thumb: cn(
			"size-4 shrink-0 rounded-full block transition-[background-color,transform] duration-200",
			"data-[checked]:bg-neutral-950 data-[unchecked]:bg-gray-500",
		),
	},
});

export interface ToggleProps
	extends Omit<React.ComponentPropsWithoutRef<typeof Switch.Root>, "className"> {
	className?: string;
	/** Optional label (e.g. "roast mode") for accessibility / CLI style. */
	label?: React.ReactNode;
}

const { root, thumb } = toggleVariants();

export function Toggle({ className, label, ...props }: ToggleProps) {
	return (
		<div className="inline-flex items-center gap-3 font-mono text-xs font-normal text-neutral-50 [&:has([data-checked])>span:last-child]:text-emerald-500 [&:has([data-unchecked])>span:last-child]:text-gray-500">
			<Switch.Root
				aria-label={typeof label === "string" ? label : undefined}
				className={cn(root(), className)}
				{...props}
			>
				<Switch.Thumb className={thumb()} />
			</Switch.Root>
			{label != null ? <span>{label}</span> : null}
		</div>
	);
}

export { toggleVariants };
