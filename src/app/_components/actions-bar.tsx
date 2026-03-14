"use client";

import { Button } from "@components/ui/button";
import { Toggle } from "@components/ui/toggle";

interface ActionsBarProps {
	/** When false, the roast_my_code button is disabled */
	hasCode?: boolean;
}

export function ActionsBar({ hasCode = true }: ActionsBarProps) {
	return (
		<div className="flex w-full max-w-[780px] items-center justify-between">
			<div className="flex items-center gap-4">
				<div className="flex items-center gap-2.5">
					<Toggle defaultChecked label="roast mode" />
					<span className="font-mono text-xs font-normal text-muted-foreground">
						{"// maximum sarcasm enabled"}
					</span>
				</div>
			</div>
			<Button disabled={!hasCode}>
				<span className="opacity-70">{"$"}</span>
				<span>roast_my_code</span>
			</Button>
		</div>
	);
}
