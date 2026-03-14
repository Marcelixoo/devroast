"use client";

import Prism from "prismjs";
import * as React from "react";
import Editor from "react-simple-code-editor";

import { cn } from "@/lib/utils";

import "prismjs/components/prism-javascript";
import "prismjs/themes/prism-tomorrow.css";

function highlightCode(code: string, language: string) {
	try {
		const grammar = Prism.languages[language as keyof typeof Prism.languages] ?? Prism.languages.javascript;
		return Prism.highlight(code, grammar, language);
	} catch {
		return code;
	}
}

export interface CodeEditorProps {
	/** Initial/default value (controlled use value + onChange) */
	defaultValue?: string;
	/** Controlled value */
	value?: string;
	onChange?: (value: string) => void;
	/** Placeholder when empty */
	placeholder?: string;
	/** Optional filename shown in header */
	filename?: string;
	/** Language for syntax highlighting */
	lang?: string;
	/** Optional className for the wrapper */
	className?: string;
	/** Accessibility */
	"aria-label"?: string;
}

export function CodeEditor({
	defaultValue = "",
	value,
	onChange,
	placeholder = "// paste your code here...",
	filename,
	lang = "javascript",
	className,
	"aria-label": ariaLabel,
}: CodeEditorProps) {
	const isControlled = value !== undefined;
	const [internalValue, setInternalValue] = React.useState(defaultValue);
	const code = isControlled ? value : internalValue;

	const handleValueChange = (newCode: string) => {
		if (!isControlled) setInternalValue(newCode);
		onChange?.(newCode);
	};

	return (
		<div
			className={cn(
				"flex w-full flex-col overflow-hidden rounded-none border border-border bg-[#111111] font-mono",
				className,
			)}
		>
			<div className="flex h-10 items-center gap-3 border-b border-border px-4">
				<span className="size-2.5 rounded-full bg-red-500" aria-hidden />
				<span className="size-2.5 rounded-full bg-amber-500" aria-hidden />
				<span className="size-2.5 rounded-full bg-emerald-500" aria-hidden />
				<div className="min-w-0 flex-1" />
				{filename ? (
					<span className="text-xs font-normal text-muted-foreground">{filename}</span>
				) : null}
			</div>
			<div className="code-editor-body min-h-[320px] overflow-auto">
				<Editor
					aria-label={ariaLabel ?? "Code input"}
					highlight={(code) => highlightCode(code, lang)}
					onValueChange={handleValueChange}
					padding={12}
					placeholder={placeholder}
					preClassName="!m-0 !border-0 !bg-transparent !font-mono !text-[13px] !leading-relaxed"
					style={{ fontFamily: "var(--font-mono), ui-monospace, monospace", fontSize: 13 }}
					tabSize={2}
					textareaClassName="!min-h-[300px] !bg-transparent !font-mono !text-[13px] !leading-relaxed !text-foreground !caret-foreground focus:!outline-none focus:!ring-0"
					value={code}
				/>
			</div>
		</div>
	);
}
