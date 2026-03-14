export default function LeaderboardPage() {
	return (
		<div className="mx-auto flex w-full max-w-[960px] flex-col gap-8 px-10 pt-20">
			<div className="flex items-center gap-2">
				<span className="text-sm font-bold text-primary">{"//"}</span>
				<h1 className="text-sm font-bold text-foreground">shame_leaderboard</h1>
			</div>
			<p className="text-[13px] font-normal text-muted-foreground">
				{"// the worst code on the internet, ranked by shame"}
			</p>
			<p className="font-mono text-sm text-muted-foreground">Coming soon.</p>
		</div>
	);
}
