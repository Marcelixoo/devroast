"use client";

import type * as React from "react";

import { cn } from "@/lib/utils";

export interface ScoreRingProps extends React.HTMLAttributes<HTMLDivElement> {
	/** Current score value (e.g. 3.5) */
	value: number;
	/** Maximum score (e.g. 10); used to compute the arc and display "value/max" */
	max?: number;
	/** Ring size in pixels; default 180 */
	size?: number;
	/** Stroke width of the ring; default 4 */
	strokeWidth?: number;
}

export function ScoreRing({
	className,
	value,
	max = 10,
	size = 180,
	strokeWidth = 4,
	...props
}: ScoreRingProps) {
	const percent = Math.min(1, Math.max(0, value / max));
	const r = (size - strokeWidth) / 2;
	const cx = size / 2;
	const circumference = 2 * Math.PI * r;
	const offset = circumference * (1 - percent);

	return (
		<div
			className={cn("relative flex items-center justify-center", className)}
			style={{ width: size, height: size }}
			{...props}
		>
			<svg className="absolute rotate-[-90deg]" width={size} height={size} aria-hidden>
				<title>
					Score {value} of {max}
				</title>
				{/* Track */}
				<circle
					cx={cx}
					cy={cx}
					r={r}
					fill="none"
					stroke="currentColor"
					strokeWidth={strokeWidth}
					className="text-neutral-800"
				/>
				{/* Progress arc: gradient emerald -> amber */}
				<defs>
					<linearGradient id="score-ring-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
						<stop offset="0%" stopColor="#10B981" />
						<stop offset="100%" stopColor="#F59E0B" />
					</linearGradient>
				</defs>
				<circle
					cx={cx}
					cy={cx}
					r={r}
					fill="none"
					stroke="url(#score-ring-gradient)"
					strokeWidth={strokeWidth}
					strokeLinecap="round"
					strokeDasharray={circumference}
					strokeDashoffset={offset}
					className="transition-[stroke-dashoffset] duration-500"
				/>
			</svg>
			<div className="flex flex-col items-center gap-0.5 font-mono leading-none">
				<span className="text-[48px] font-bold text-neutral-50">{value}</span>
				<span className="text-base font-normal text-gray-600">/ {max}</span>
			</div>
		</div>
	);
}
