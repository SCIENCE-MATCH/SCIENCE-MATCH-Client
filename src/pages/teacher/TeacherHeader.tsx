import Logo from '@/components/domain/Logo';
import { useLocation, useNavigate } from 'react-router-dom';

const TAB_CONFIG = {
	'수업 준비': ['학습지', '1:1 질문지'],
	수업: ['학습내역', '학습지', '1:1 질문지', '보고서'],
	관리: ['학생관리', '반관리'],
} as const;

type MainTab = keyof typeof TAB_CONFIG | 'MyPage';

const MAIN_SEGMENT_TO_TAB: Record<string, MainTab> = {
	prepare: '수업 준비',
	class: '수업',
	manage: '관리',
	mypage: 'MyPage',
};

const TAB_TO_MAIN_SEGMENT: Record<Exclude<MainTab, 'MyPage'>, string> = {
	'수업 준비': 'prepare',
	수업: 'class',
	관리: 'manage',
};

const SUB_TAB_TO_SEGMENT: Record<
	Exclude<MainTab, 'MyPage'>,
	Record<string, string>
> = {
	'수업 준비': {
		학습지: 'worksheet',
		'1:1 질문지': 'quiz',
	},
	수업: {
		학습내역: 'history',
		학습지: 'worksheet',
		'1:1 질문지': 'quiz',
		보고서: 'report',
	},
	관리: {
		학생관리: 'student',
		반관리: 'team',
	},
};

const TeacherHeader = () => {
	const navigate = useNavigate();
	const location = useLocation();

	const pathSegments = location.pathname.split('/').filter(Boolean);
	const mainSegment = pathSegments[1] ?? 'class';
	const subSegment = pathSegments[2];

	const activeTab = MAIN_SEGMENT_TO_TAB[mainSegment] ?? '수업';

	const getActiveSubTab = () => {
		if (activeTab === 'MyPage') {
			return '';
		}

		const subMap = SUB_TAB_TO_SEGMENT[activeTab];
		const found = Object.entries(subMap).find(
			([, segment]) => segment === subSegment,
		);
		return found?.[0] ?? TAB_CONFIG[activeTab][0];
	};

	const activeSubTab = getActiveSubTab();

	const handleMainTabClick = (tab: Exclude<MainTab, 'MyPage'>) => {
		const defaultSubTab = TAB_CONFIG[tab][0];
		const defaultSubSegment = SUB_TAB_TO_SEGMENT[tab][defaultSubTab];
		navigate(`/teacher/${TAB_TO_MAIN_SEGMENT[tab]}/${defaultSubSegment}`);
	};

	const handleSubTabClick = (subTab: string) => {
		if (activeTab === 'MyPage') {
			return;
		}

		const subSegmentValue = SUB_TAB_TO_SEGMENT[activeTab][subTab];
		navigate(`/teacher/${TAB_TO_MAIN_SEGMENT[activeTab]}/${subSegmentValue}`);
	};

	return (
		<header
			className={`absolute left-0 top-0 min-w-340 w-full bg-background-default flex flex-col items-center
        shadow-[0_0.5rem_1rem_var(--shadow-default)]
        ${activeTab === 'MyPage' ? 'h-12.5' : 'h-25'}`}
		>
			<div
				className={`h-12.5 w-full px-6 grid grid-cols-3 items-center bg-background-default ${
					activeTab === 'MyPage' ? '' : 'border-b-2 border-border-normal h-13.5'
				}`}
			>
				<Logo className="text-3xl!" />

				<div className="flex flex-row items-center justify-center gap-24">
					{Object.keys(TAB_CONFIG).map((tab) => {
						const isSelected = activeTab === tab;
						return (
							<button
								key={`tab_${tab}`}
								type="button"
								onClick={() =>
									handleMainTabClick(tab as Exclude<MainTab, 'MyPage'>)
								}
								className={`relative flex h-11.5 w-60 items-center justify-center title-l-bold
                  active:outline-none cursor-pointer
                  ${isSelected ? 'text-main' : 'text-text-sub'}`}
							>
								{tab}
								<span
									className={`absolute -bottom-0.75 left-1/2 h-1 -translate-x-1/2 bg-main transition-all duration-200 ${
										isSelected ? 'w-30' : 'w-0'
									}`}
								/>
							</button>
						);
					})}
				</div>

				<div className="mr-[2.6rem] text-right">
					<button
						type="button"
						onClick={() => navigate('/teacher/mypage')}
						className={`rounded-full relative pl-8 pr-8.5 py-2 title-m-bold leading-[1.936rem] cursor-pointer ${
							activeTab === 'MyPage' ? 'text-main' : 'text-text-sub'
						}`}
					>
						내 정보
						<span
							className={`absolute -bottom-0.75 left-1/2 h-1 -translate-x-1/2 bg-main transition-all duration-200 ${
								activeTab === 'MyPage' ? 'w-25' : 'w-0'
							}`}
						/>
					</button>
				</div>
			</div>

			{activeTab !== 'MyPage' && (
				<div className="h-12.5 w-full bg-background-default flex items-center justify-center">
					<div className="flex flex-row items-center justify-center gap-24">
						{TAB_CONFIG[activeTab].map((subTab) => {
							const isSelected = activeSubTab === subTab;
							return (
								<button
									key={`subtab_${subTab}`}
									type="button"
									onClick={() => handleSubTabClick(subTab)}
									className={`relative flex h-11.5 w-60 items-center justify-center title-l-bold
                  active:outline-none cursor-pointer
                  ${isSelected ? 'text-main' : 'text-text-sub'}`}
								>
									{subTab}
									<span
										className={`absolute -bottom-0.75 left-1/2 h-1 -translate-x-1/2 bg-main transition-[width] duration-200 ${
											isSelected ? 'w-30' : 'w-0'
										}`}
									/>
								</button>
							);
						})}
					</div>
				</div>
			)}
		</header>
	);
};

export default TeacherHeader;
