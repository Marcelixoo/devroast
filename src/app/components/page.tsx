import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@components/ui/card";
import { CodeBlock } from "@components/ui/code-block";
import { DiffLine } from "@components/ui/diff-line";
import { ScoreRing } from "@components/ui/score-ring";
import { Table, TableCell, TableRow } from "@components/ui/table";
import { Toggle } from "@components/ui/toggle";
import type React from "react";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<section className="flex flex-col gap-6 rounded-xl border border-neutral-800 bg-neutral-900/60 p-6">
			<div className="flex items-center gap-2 font-mono text-sm font-bold">
				<span className="text-emerald-500">{"//"}</span>
				<span className="text-neutral-50">{title}</span>
			</div>
			{children}
		</section>
	);
}

export default function ComponentsPage() {
	return (
		<main className="min-h-screen bg-neutral-950 px-6 py-10 text-neutral-50">
			<div className="mx-auto flex max-w-5xl flex-col gap-10">
				<header className="flex flex-col gap-2">
					<h1 className="text-3xl font-semibold tracking-tight text-neutral-50">UI Components</h1>
					<p className="max-w-2xl text-sm text-neutral-400">
						Foundational building blocks used across the app. This page documents the available
						variants and recommended usage.
					</p>
				</header>

				<Section title="buttons">
					<div className="flex items-center gap-2 font-mono text-sm font-bold">
						<span className="text-emerald-500">{"//"}</span>
						<span className="text-neutral-50">buttons</span>
					</div>

					<div className="flex flex-col gap-6">
						<div className="flex flex-col gap-4">
							<p className="text-xs font-medium uppercase tracking-wide text-neutral-400">
								Button row (design reference)
							</p>
							<div className="flex flex-wrap items-center gap-4">
								<Button>
									<span className="opacity-70">{"$"}</span>
									<span>roast_my_code</span>
								</Button>
								<Button variant="secondary">
									<span className="opacity-70">{"$"}</span>
									<span>share_roast</span>
								</Button>
								<Button variant="link">
									<span className="opacity-70">{"$"}</span>
									<span>view_all &gt;&gt;</span>
								</Button>
							</div>
						</div>

						<div className="space-y-2">
							<p className="text-xs font-medium uppercase tracking-wide text-neutral-400">
								Variants
							</p>
							<div className="flex flex-wrap items-center gap-4">
								<Button>
									<span className="opacity-70">{"$"}</span>
									<span>primary</span>
								</Button>
								<Button variant="secondary">
									<span className="opacity-70">{"$"}</span>
									<span>secondary</span>
								</Button>
								<Button variant="link">
									<span className="opacity-70">{"$"}</span>
									<span>link</span>
								</Button>
								<Button variant="outline">
									<span className="opacity-70">{"$"}</span>
									<span>outline</span>
								</Button>
								<Button variant="ghost">
									<span className="opacity-70">{"$"}</span>
									<span>ghost</span>
								</Button>
								<Button variant="destructive">
									<span className="opacity-70">{"$"}</span>
									<span>destructive</span>
								</Button>
							</div>
						</div>

						<div className="space-y-2">
							<p className="text-xs font-medium uppercase tracking-wide text-neutral-400">Sizes</p>
							<div className="flex flex-wrap items-center gap-4">
								<Button size="sm">
									<span className="opacity-70">{"$"}</span>
									<span>small</span>
								</Button>
								<Button size="md">
									<span className="opacity-70">{"$"}</span>
									<span>medium</span>
								</Button>
								<Button size="lg">
									<span className="opacity-70">{"$"}</span>
									<span>large</span>
								</Button>
								<Button size="icon" aria-label="Icon button">
									<span className="opacity-70">{"$"}</span>
									<span className="text-lg">★</span>
								</Button>
							</div>
						</div>

						<div className="space-y-2">
							<p className="text-xs font-medium uppercase tracking-wide text-neutral-400">States</p>
							<div className="flex flex-wrap items-center gap-4">
								<Button>
									<span className="opacity-70">{"$"}</span>
									<span>default</span>
								</Button>
								<Button disabled>
									<span className="opacity-70">{"$"}</span>
									<span>disabled</span>
								</Button>
								<Button className="gap-2">
									<span className="inline-flex h-3 w-3 animate-spin rounded-full border-2 border-neutral-200 border-t-transparent" />
									<span className="opacity-70">{"$"}</span>
									<span>loading</span>
								</Button>
							</div>
						</div>

						<div className="space-y-2">
							<p className="text-xs font-medium uppercase tracking-wide text-neutral-400">
								Composition
							</p>
							<p className="text-xs text-neutral-400">
								Compose icons or other content as children instead of toggling behavior with props.
							</p>
							<div className="flex flex-wrap items-center gap-4">
								<Button>
									<span className="opacity-70">{"$"}</span>
									<span>run_roast</span>
									<span className="text-sm">🚀</span>
								</Button>
								<Button variant="secondary">
									<span className="opacity-70">{"$"}</span>
									<span>copy_code</span>
									<span className="text-xs text-neutral-400">⌘C</span>
								</Button>
							</div>
						</div>
					</div>
				</Section>

				<Section title="toggle">
					<div className="flex flex-wrap items-center gap-8">
						<Toggle defaultChecked label="roast mode" />
						<Toggle label="roast mode" />
					</div>
				</Section>

				<Section title="badge_status">
					<div className="flex flex-wrap items-center gap-6">
						<Badge variant="critical">critical</Badge>
						<Badge variant="warning">warning</Badge>
						<Badge variant="good">good</Badge>
						<Badge variant="verdict">needs_serious_help</Badge>
					</div>
				</Section>

				<Section title="cards">
					<Card className="max-w-[480px]">
						<CardHeader status="critical">critical</CardHeader>
						<CardTitle>using var instead of const/let</CardTitle>
						<CardDescription>
							the var keyword is function-scoped rather than block-scoped, which can lead to
							unexpected behavior and bugs. modern javascript uses const for immutable bindings and
							let for mutable ones.
						</CardDescription>
					</Card>
				</Section>

				<Section title="code_block">
					<div className="max-w-[560px]">
						<CodeBlock
							code={`function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`}
							lang="javascript"
							filename="calculate.js"
						/>
					</div>
				</Section>

				<Section title="diff_line">
					<div className="flex w-full max-w-[560px] flex-col">
						<DiffLine prefix="-">var total = 0;</DiffLine>
						<DiffLine prefix="+">const total = 0;</DiffLine>
						<DiffLine prefix=" ">{"for (let i = 0; i < items.length; i++) {"}</DiffLine>
					</div>
				</Section>

				<Section title="table_row">
					<Table>
						<tbody>
							<TableRow>
								<TableCell>#1</TableCell>
								<TableCell className="font-bold text-red-500">2.1</TableCell>
								<TableCell width="fill" className="text-gray-500">
									function calculateTotal(items) {"{"} var total = 0; ...
								</TableCell>
								<TableCell>javascript</TableCell>
							</TableRow>
						</tbody>
					</Table>
				</Section>

				<Section title="score_ring">
					<ScoreRing value={3.5} max={10} />
				</Section>
			</div>
		</main>
	);
}
