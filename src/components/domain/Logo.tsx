const Logo = ({ className }: { className?: string }) => {
	return (
		<h1 className={`flex flex-row headline-l-bold ${className ?? 'text-5xl!'}`}>
			<p className="text-main mr-1">Science</p>Match
		</h1>
	);
};

export default Logo;
