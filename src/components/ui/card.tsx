import type * as React from "react";
import { tv } from "tailwind-variants";

import { cn } from "@/lib/utils";

const cardVariants = tv({
	slots: {
		root: "flex flex-col gap-3 rounded-none border border-neutral-800 bg-transparent p-5",
		header: "inline-flex items-center gap-2 font-mono text-xs font-normal",
		title: "font-mono text-[13px] font-normal text-neutral-50",
		description: "font-mono text-xs font-normal leading-relaxed text-gray-500",
	},
	variants: {
		status: {
			critical: {
				header: "text-red-500 [&>[data-dot]]:bg-red-500",
			},
			warning: {
				header: "text-amber-500 [&>[data-dot]]:bg-amber-500",
			},
			good: {
				header: "text-emerald-500 [&>[data-dot]]:bg-emerald-500",
			},
		},
	},
	defaultVariants: {
		status: "critical",
	},
});

const { root, header, title, description } = cardVariants();

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
	return <div className={cn(root(), className)} {...props} />;
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
	status?: "critical" | "warning" | "good";
}

export function CardHeader({
	className,
	status = "critical",
	children,
	...props
}: CardHeaderProps) {
	return (
		<div className={cn(header({ status }), className)} {...props}>
			<span data-dot className="size-2 shrink-0 rounded-full" aria-hidden />
			{children}
		</div>
	);
}

export interface CardTitleProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function CardTitle({ className, ...props }: CardTitleProps) {
	return <p className={cn(title(), className)} {...props} />;
}

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function CardDescription({ className, ...props }: CardDescriptionProps) {
	return <p className={cn(description(), className)} {...props} />;
}

export { cardVariants };
