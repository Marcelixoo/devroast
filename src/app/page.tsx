import { buttonVariants } from "@components/ui/button";
import { Table, TableCell, TableRow } from "@components/ui/table";
import Link from "next/link";

import { CodeInputSection } from "./_components/code-input-section";

const SAMPLE_CODE = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}
// TODO: handle tax calculation
// TODO: handle currency conversion
`;

const LEADERBOARD_ROWS = [
	{
		rank: "#1",
		score: "2.1",
		code: "function calculateTotal(items) { var total = 0; ...",
		lang: "javascript",
	},
	{ rank: "#2", score: "3.4", code: "const sum = (a, b) => a + b; ...", lang: "javascript" },
	{ rank: "#3", score: "4.0", code: "var x = 1; var y = 2; ...", lang: "javascript" },
];

export default function Home() {
	return (
		<div className="mx-auto flex w-full max-w-[960px] flex-col gap-16 px-10 pt-20">
			<div className="mx-auto flex flex-col gap-8">
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-bold text-primary">{"$"}</span>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              paste your code. get roasted.
            </h1>
          </div>
          <p className="text-sm font-normal text-muted-foreground">
            {"// drop your code below and we'll rate it — brutally honest or full roast mode"}
          </p>
        </section>

        {/* Code editor + actions (state shared so button enables only when code is present) */}
        <CodeInputSection initialCode={SAMPLE_CODE} />

			  {/* Footer hint */}
        <div className="flex justify-center gap-6 font-mono text-xs font-normal text-muted-foreground">
          <span>2,847 codes roasted</span>
          <span>·</span>
          <span>avg score: 4.2/10</span>
        </div>
      </div>

			{/* Leaderboard preview */}
			<section className="flex flex-col gap-6">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-2">
						<span className="text-sm font-bold text-primary">{"//"}</span>
						<h2 className="text-sm font-bold text-foreground">shame_leaderboard</h2>
					</div>
					<Link href="/leaderboard" className={buttonVariants({ variant: "link" })}>
						<span className="opacity-70">{"$"}</span>
						<span>view_all &gt;&gt;</span>
					</Link>
				</div>
				<p className="text-[13px] font-normal text-muted-foreground">
					{"// the worst code on the internet, ranked by shame"}
				</p>

				<div className="overflow-hidden rounded-none border border-border">
					<Table>
						<thead>
							<TableRow>
								<TableCell className="w-[50px] bg-surface py-3 font-normal text-muted-foreground">
									#
								</TableCell>
								<TableCell className="w-[70px] bg-surface font-normal text-muted-foreground">
									score
								</TableCell>
								<TableCell width="fill" className="bg-surface font-normal text-muted-foreground">
									code
								</TableCell>
								<TableCell className="w-[100px] bg-surface font-normal text-muted-foreground">
									lang
								</TableCell>
							</TableRow>
						</thead>
						<tbody>
							{LEADERBOARD_ROWS.map((row) => (
								<TableRow key={row.rank}>
									<TableCell className="w-[50px] text-muted-foreground">{row.rank}</TableCell>
									<TableCell className="w-[70px] font-bold text-accent-red">{row.score}</TableCell>
									<TableCell width="fill" className="text-muted-foreground">
										{row.code}
									</TableCell>
									<TableCell className="w-[100px] text-muted-foreground">{row.lang}</TableCell>
								</TableRow>
							))}
						</tbody>
					</Table>
				</div>

				<p className="text-center font-mono text-xs font-normal text-muted-foreground">
					showing top 3 of 2,847 ·{" "}
					<Link href="/leaderboard" className="text-muted-foreground underline hover:text-foreground">
						view full leaderboard &gt;&gt;
					</Link>
				</p>
			</section>

			<div className="h-16" />
		</div>
	);
}
