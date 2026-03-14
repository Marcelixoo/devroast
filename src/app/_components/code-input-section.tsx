"use client";

import { useState } from "react";

import { CodeEditor } from "@components/ui/code-editor";

import { ActionsBar } from "./actions-bar";

interface CodeInputSectionProps {
	initialCode: string;
}

export function CodeInputSection({ initialCode }: CodeInputSectionProps) {
	const [code, setCode] = useState(initialCode);
	const hasCode = code.trim().length > 0;

	return (
		<>
			<section className="w-full max-w-[780px]">
				<CodeEditor filename="cart.js" value={code} onChange={setCode} />
			</section>
			<ActionsBar hasCode={hasCode} />
		</>
	);
}
