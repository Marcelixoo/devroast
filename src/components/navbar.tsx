import Link from "next/link";

import { cn } from "@/lib/utils";

export interface NavbarProps {
	className?: string;
}

export function Navbar({ className }: NavbarProps) {
	return (
		<header
			className={cn(
				"flex h-14 w-full items-center justify-between border-b border-border bg-background px-10",
				className,
			)}
		>
			<Link href="/" className="flex items-center gap-2 font-mono font-bold text-foreground">
				<span className="text-xl text-primary">{">"}</span>
				<span className="text-lg font-medium">devroast</span>
			</Link>
			<nav className="flex items-center gap-6">
				<Link
					href="/leaderboard"
					className="font-mono text-[13px] font-normal text-muted-foreground hover:text-foreground"
				>
					leaderboard
				</Link>
			</nav>
		</header>
	);
}
