import { Search, X } from 'lucide-react';

interface ClassWidgetActionBarProps {
	viewSearchBar: boolean;
	searchValue: string;
	searchPlaceholder: string;
	onSearchChange: (value: string) => void;
	onOpenSearch: () => void;
	onCloseSearch: () => void;
	onExtendAll: () => void;
}

const ClassWidgetActionBar = ({
	viewSearchBar,
	searchValue,
	searchPlaceholder,
	onSearchChange,
	onOpenSearch,
	onCloseSearch,
	onExtendAll,
}: ClassWidgetActionBarProps) => {
	return (
		<div className="flex h-12.5 w-full items-center justify-center border-x border-gray-200 bg-white">
			{viewSearchBar ? (
				<div className="flex h-10 w-50 px-2 overflow-hidden bg-white text-[0.9375rem] font-medium">
					<div className="flex h-10 w-8.75 items-center justify-center text-gray-400">
						<Search className="h-[0.78125rem] w-[0.78125rem]" />
					</div>
					<input
						value={searchValue}
						onChange={(event) => onSearchChange(event.target.value)}
						maxLength={10}
						placeholder={searchPlaceholder}
						className="h-10 w-full  border-none text-[0.9375rem] font-medium outline-none"
					/>
					<button
						onClick={onCloseSearch}
						className="flex h-10 w-8.75 items-center justify-center text-gray-400"
					>
						<X className="h-4 w-4" />
					</button>
				</div>
			) : (
				<>
					<button
						onClick={onExtendAll}
						className="mx-1.25 h-8 w-20 rounded-md border border-gray-200 bg-gray-50 text-[0.8125rem]"
					>
						전체 열기
					</button>
					<button
						onClick={onOpenSearch}
						className="mx-1.25 h-8 w-20 rounded-md border border-gray-200 bg-gray-50 text-[0.8125rem]"
					>
						검색
					</button>
				</>
			)}
		</div>
	);
};

export default ClassWidgetActionBar;