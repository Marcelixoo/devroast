import { Navbar } from "@components/navbar";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
	title: "devroast — paste your code. get roasted.",
	description: "Drop your code and we'll rate it. Brutally honest or full roast mode.",
};

const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-jetbrains-mono",
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={jetbrainsMono.variable}>
			<body className="min-h-screen flex flex-col bg-background text-foreground font-mono">
				<Navbar />
				<main className="flex-1">{children}</main>
			</body>
		</html>
	);
}
