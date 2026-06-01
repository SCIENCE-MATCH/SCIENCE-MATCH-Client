import { ChevronDown, ChevronRight } from 'lucide-react';

export interface ClassWidgetListItem {
	id: number;
	name: string;
}

export interface ClassWidgetGroup<TItem extends ClassWidgetListItem> {
	id: string | number;
	label: string;
	count: number;
	extended: boolean;
	items: TItem[];
}

interface ClassWidgetGroupedListProps<TItem extends ClassWidgetListItem> {
	groups: ClassWidgetGroup<TItem>[];
	selectedItemId: number;
	onToggleGroup: (groupId: ClassWidgetGroup<TItem>['id']) => void;
	onSelectItem: (item: TItem, group: ClassWidgetGroup<TItem>) => void;
}

const ClassWidgetGroupedList = <TItem extends ClassWidgetListItem>({
	groups,
	selectedItemId,
	onToggleGroup,
	onSelectItem,
}: ClassWidgetGroupedListProps<TItem>) => {
	return (
		<div className="flex h-0 min-h-0 w-50 flex-1 flex-col overflow-x-hidden overflow-y-auto rounded-b-md border border-t-0 border-gray-200 scrollbar-thin scrollbar-track-gray-50 scrollbar-thumb-gray-400 hover:scrollbar-thumb-(--main)">
			{groups.map((group) => group.items.length > 0 && (
				<div key={group.id} className="flex flex-col">
					<div
						onClick={() => onToggleGroup(group.id)}
						className="flex h-12.5 w-50 cursor-pointer items-center border-b border-b-gray-200 bg-gray-50"
					>
						<button className="h-12.5 w-10 text-xl hover:text-(--main)">
							{group.extended ? (
								<ChevronDown className="mx-auto h-[1.09375rem] w-[1.09375rem]" />
							) : (
								<ChevronRight className="mx-auto h-[1.09375rem] w-[1.09375rem]" />
							)}
						</button>
						<span className="ml-1.25 text-[0.9375rem] font-bold">
							{group.label}
						</span>
						<span className="ml-auto mr-5 text-[0.9375rem] font-medium text-gray-500">
							{group.count}명
						</span>
					</div>
					{group.extended &&
						group.items.map((item) => (
							<div
								key={item.id}
								onClick={() => onSelectItem(item, group)}
								className="flex h-13.75 w-50 cursor-pointer items-center border-b border-b-gray-50 bg-white pl-6.25"
							>
								<span
									className={`ml-1.25 text-[0.9375rem] ${selectedItemId === item.id ? 'font-bold text-(--main)' : 'font-normal text-gray-700'}`}
								>
									{item.name}
								</span>
							</div>
						))}
				</div>
			))}
		</div>
	);
};

export default ClassWidgetGroupedList;