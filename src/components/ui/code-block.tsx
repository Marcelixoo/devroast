import { codeToHtml } from "shiki";
import type { BundledTheme } from "shiki/themes";

import { cn } from "@/lib/utils";

export interface CodeBlockProps {
	/** Raw source code to highlight */
	code: string;
	/** Language for syntax highlighting (e.g. "javascript", "typescript") */
	lang?: string;
	/** Theme name; defaults to "vesper" */
	theme?: BundledTheme;
	/** Optional filename shown in header (e.g. "calculate.js") */
	filename?: string;
	/** Optional className for the wrapper */
	className?: string;
}

export async function CodeBlock({
	code,
	lang = "javascript",
	theme = "vesper",
	filename,
	className,
}: CodeBlockProps) {
	const html = await codeToHtml(code, {
		lang,
		theme,
	});

	return (
		<div
			className={cn(
				"flex w-full flex-col overflow-hidden rounded-none border border-neutral-800 bg-[#111111] font-mono",
				className,
			)}
		>
			<div className="flex h-10 items-center gap-3 border-b border-neutral-800 px-4">
				<span className="size-2.5 rounded-full bg-red-500" aria-hidden />
				<span className="size-2.5 rounded-full bg-amber-500" aria-hidden />
				<span className="size-2.5 rounded-full bg-emerald-500" aria-hidden />
				<div className="min-w-0 flex-1" />
				{filename ? <span className="text-xs font-normal text-gray-600">{filename}</span> : null}
			</div>
			<div
				className="overflow-x-auto p-3 text-[13px] leading-relaxed [&_pre]:m-0 [&_pre]:whitespace-pre [&_pre]:font-mono [&_pre]:text-inherit"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: shiki output is sanitized
				dangerouslySetInnerHTML={{ __html: html }}
			/>
		</div>
	);
}
