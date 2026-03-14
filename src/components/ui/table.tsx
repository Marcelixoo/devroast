import type * as React from "react";

import { cn } from "@/lib/utils";

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {}

export function Table({ className, ...props }: TableProps) {
	return <table className={cn("w-full border-collapse font-mono", className)} {...props} />;
}

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {}

export function TableRow({ className, ...props }: TableRowProps) {
	return <tr className={cn("border-b border-neutral-800", className)} {...props} />;
}

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
	/** Optional width constraint: "fill" for code preview column */
	width?: "fixed" | "fill";
}

export function TableCell({ className, width = "fixed", ...props }: TableCellProps) {
	return (
		<td
			className={cn(
				"py-4 px-5 text-xs font-normal text-gray-500",
				width === "fill" && "min-w-0 w-full",
				width === "fixed" && "shrink-0",
				className,
			)}
			{...props}
		/>
	);
}
