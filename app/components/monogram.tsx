export function Monogram({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 32 32"
			fill="none"
			aria-hidden="true"
			focusable="false"
			className={className}
		>
			<title>ART</title>
			<rect
				x="1"
				y="1"
				width="30"
				height="30"
				rx="2"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
			<text
				x="16"
				y="21.5"
				textAnchor="middle"
				fill="currentColor"
				fontFamily="Newsreader, Georgia, 'Times New Roman', serif"
				fontSize="13"
				fontWeight="500"
				letterSpacing="-0.4"
			>
				ART
			</text>
		</svg>
	);
}
