import { useEffect, useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';

type StudentInfo = {
	id: number | null;
	name: string;
	grade: string;
};

type SolvedAQItem = {
	category: 'MULTIPLE' | 'NORMAL';
	title: string;
	questionNum: number;
	correctPercent: number;
	createdAt: string;
};

type NotSolvedAQItem = {
	category: 'MULTIPLE' | 'NORMAL';
	title: string;
	assignStatus: 'WAITING' | 'GRADING';
	createdAt: string;
};

type SolvedPTItem = {
	question: string;
	createdAt: string;
};

type SummaryData = {
	assignQuestionTotalNum: number;
	assignQuestionAverageScore: number;
	assignPaperTotalNum: number;
	assignPaperCorrectPercent: number;
	solvedAQDto: SolvedAQItem[];
	notSolvedAQDto: NotSolvedAQItem[];
	solvedPTDto: SolvedPTItem[];
};

const formatDate = (date: Date) => {
	const year = String(date.getFullYear()).slice(-2);
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}.${month}.${day}`;
};

const toInputDate = (date: Date) => {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, '0');
	const day = String(date.getDate()).padStart(2, '0');
	return `${year}-${month}-${day}`;
};

const startOfDay = (date: Date) => {
	const d = new Date(date);
	d.setHours(0, 0, 0, 0);
	return d;
};

const endOfDay = (date: Date) => {
	const d = new Date(date);
	d.setHours(23, 59, 59, 999);
	return d;
};

const cutLongText = (text: string, limit: number) =>
	text.length > limit ? `${text.slice(0, limit)}...` : text;

const MOCK_DATA: SummaryData = {
	assignQuestionTotalNum: 42,
	assignQuestionAverageScore: 83,
	assignPaperTotalNum: 18,
	assignPaperCorrectPercent: 76,
	solvedAQDto: [
		{
			category: 'MULTIPLE',
			title: '화학 변화와 질량 보존 법칙 핵심 체크',
			questionNum: 12,
			correctPercent: 91,
			createdAt: '2026-04-28',
		},
		{
			category: 'NORMAL',
			title: '지구와 달 단원 마무리 테스트',
			questionNum: 8,
			correctPercent: 75,
			createdAt: '2026-04-20',
		},
		{
			category: 'MULTIPLE',
			title: '물질의 상태 변화 예상문제',
			questionNum: 10,
			correctPercent: 82,
			createdAt: '2026-04-12',
		},
	],
	notSolvedAQDto: [
		{
			category: 'MULTIPLE',
			title: '유전과 진화 서술형 대비 자료',
			assignStatus: 'WAITING',
			createdAt: '2026-04-30',
		},
		{
			category: 'NORMAL',
			title: '힘과 운동 심화 학습지',
			assignStatus: 'GRADING',
			createdAt: '2026-04-18',
		},
	],
	solvedPTDto: [
		{
			question: '속력 그래프에서 기울기가 의미하는 값이 헷갈려요.',
			createdAt: '2026-04-27',
		},
		{
			question: '밀도 계산에서 단위 변환을 빠르게 하는 방법이 있나요?',
			createdAt: '2026-04-24',
		},
	],
};

const SkeletonLine = ({ className }: { className: string }) => (
	<div className={`animate-pulse rounded bg-gray-200/80 ${className}`} />
);

const HistoryPage = () => {
	const { studentInfo } = useOutletContext<{ studentInfo: StudentInfo }>();

	const today = useMemo(() => new Date(), []);
	const oneMonthAgo = useMemo(() => {
		const d = new Date();
		d.setMonth(d.getMonth() - 1);
		return d;
	}, []);

	const [dateFrom, setDateFrom] = useState<Date>(startOfDay(oneMonthAgo));
	const [dateTo, setDateTo] = useState<Date>(endOfDay(today));
	const [isFilterModalOn, setIsFilterModalOn] = useState(false);
	const [isLoading, setIsLoading] = useState(true);
	const [summaryData, setSummaryData] = useState<SummaryData | null>(null);

	const setOneYear = () => {
		const target = new Date();
		target.setFullYear(target.getFullYear() - 1);
		setDateFrom(startOfDay(target));
		setDateTo(endOfDay(new Date()));
	};

	const setOneMonth = () => {
		const target = new Date();
		target.setMonth(target.getMonth() - 1);
		setDateFrom(startOfDay(target));
		setDateTo(endOfDay(new Date()));
	};

	const setOneWeek = () => {
		const target = new Date();
		target.setDate(target.getDate() - 7);
		setDateFrom(startOfDay(target));
		setDateTo(endOfDay(new Date()));
	};

	const setOneDay = () => {
		const now = new Date();
		setDateFrom(startOfDay(now));
		setDateTo(endOfDay(now));
	};

	useEffect(() => {
		setIsLoading(true);
		const timer = setTimeout(() => {
			const from = dateFrom.getTime();
			const to = dateTo.getTime();

			const isInRange = (dateString: string) => {
				const createdAt = new Date(dateString).getTime();
				return createdAt >= from && createdAt <= to;
			};

			const solvedAQDto = MOCK_DATA.solvedAQDto.filter((item) =>
				isInRange(item.createdAt),
			);
			const notSolvedAQDto = MOCK_DATA.notSolvedAQDto.filter((item) =>
				isInRange(item.createdAt),
			);
			const solvedPTDto = MOCK_DATA.solvedPTDto.filter((item) =>
				isInRange(item.createdAt),
			);

			const assignQuestionTotalNum = solvedAQDto.reduce(
				(acc, cur) => acc + cur.questionNum,
				0,
			);
			const assignQuestionAverageScore = solvedAQDto.length
				? Math.round(
						solvedAQDto.reduce((acc, cur) => acc + cur.correctPercent, 0) /
							solvedAQDto.length,
					)
				: 0;
			const assignPaperTotalNum = notSolvedAQDto.length + solvedPTDto.length;
			const assignPaperCorrectPercent = solvedPTDto.length
				? Math.round((solvedPTDto.length / assignPaperTotalNum) * 100)
				: 0;

			setSummaryData({
				assignQuestionTotalNum,
				assignQuestionAverageScore,
				assignPaperTotalNum,
				assignPaperCorrectPercent,
				solvedAQDto,
				notSolvedAQDto,
				solvedPTDto,
			});
			setIsLoading(false);
		}, 700);

		return () => clearTimeout(timer);
	}, [dateFrom, dateTo, studentInfo.id]);

	const attributes = ['학습지명', '문제수', '점수'];
	const widths = ['w-117.5', 'w-25', 'w-25'];

	return (
		<section className="relative flex h-full min-h-0 w-283.75 flex-1 flex-col">
			{isFilterModalOn && (
				<div className="absolute top-17.5 left-151.25 z-10 w-125 rounded-lg border border-gray-200 bg-white p-4 shadow-[0_1rem_2rem_rgba(0,0,0,0.2)]">
					<h3 className="mb-3 text-center text-[1.125rem] font-semibold text-gray-800">
						검색 조건
					</h3>
					<div className="mb-2 flex items-center gap-2 text-[0.9375rem]">
						<span className="w-35 text-[0.875rem] font-semibold text-gray-700">
							학습지 생성 기간
						</span>
						<input
							type="date"
							value={toInputDate(dateFrom)}
							onChange={(e) => {
								const next = startOfDay(new Date(e.target.value));
								setDateFrom(next);
								if (next > dateTo) setDateTo(endOfDay(next));
							}}
							className="h-10 w-32.5 rounded border border-gray-300 px-2 text-center text-[0.875rem]"
						/>
						<span>~</span>
						<input
							type="date"
							value={toInputDate(dateTo)}
							onChange={(e) => {
								const next = endOfDay(new Date(e.target.value));
								setDateTo(next);
								if (next < dateFrom) setDateFrom(startOfDay(next));
							}}
							className="h-10 w-32.5 rounded border border-gray-300 px-2 text-center text-[0.875rem]"
						/>
					</div>
					<div className="mb-4 flex items-center gap-2">
						<span className="w-35 text-[0.875rem] font-semibold text-gray-700">
							빠른 선택
						</span>
						<div className="flex gap-2">
							<button
								onClick={setOneYear}
								className="h-9 rounded-full border border-gray-300 px-3 text-[0.875rem] font-semibold text-gray-700"
							>
								1년
							</button>
							<button
								onClick={setOneMonth}
								className="h-9 rounded-full border border-gray-300 px-3 text-[0.875rem] font-semibold text-gray-700"
							>
								1달
							</button>
							<button
								onClick={setOneWeek}
								className="h-9 rounded-full border border-gray-300 px-3 text-[0.875rem] font-semibold text-gray-700"
							>
								1주
							</button>
							<button
								onClick={setOneDay}
								className="h-9 rounded-full border border-gray-300 px-3 text-[0.875rem] font-semibold text-gray-700"
							>
								1일
							</button>
						</div>
					</div>
					<div className="flex items-center">
						<button
							onClick={() => setIsFilterModalOn(false)}
							className="h-9 w-20 rounded-md bg-gray-100 text-[0.875rem] font-semibold text-gray-700"
						>
							닫기
						</button>
						<button
							onClick={setOneMonth}
							className="ml-auto inline-flex items-center gap-1 text-[0.9375rem] font-semibold text-gray-500"
						>
							<RotateCcw className="h-4 w-4" />
							전체 초기화
						</button>
					</div>
				</div>
			)}

			<div className="mb-3.75 flex h-12.5 shrink-0 items-center justify-between rounded-lg bg-white px-7.5 shadow-[0_0.2rem_1rem_var(--shadow-default)]">
				<div className="w-20" />
				<h2 className="text-[0.9375rem] font-semibold text-gray-700">
					요약 대상 기간 : {formatDate(dateFrom)} ~ {formatDate(dateTo)}
				</h2>
				<button
					onClick={() => setIsFilterModalOn((prev) => !prev)}
					className="inline-flex h-11.25 w-32.5 items-center justify-center gap-1 rounded-md border border-gray-200 bg-gray-100 text-[0.9375rem] font-bold text-gray-600"
				>
					<SlidersHorizontal className="h-4 w-4" />
					기간 선택
				</button>
			</div>

			<div className="flex min-h-0 flex-1 gap-3.75">
				<div className="flex h-full min-h-104 w-171.25 flex-2 flex-col overflow-hidden rounded-lg bg-white shadow-[0_0.2rem_1rem_var(--shadow-default)]">
					<div className="flex h-15 items-center px-7.5">
						<h3 className="text-[1rem] font-semibold text-gray-800">
							풀이 결과
						</h3>
					</div>

					<div className="flex px-7.5 pb-3.75">
						<div className="mr-3.75 flex h-17.5 w-77.5 overflow-hidden rounded-md border border-gray-200">
							<div className="flex h-full w-22.5 items-center justify-center bg-(--main-light) text-[1rem] font-semibold text-(--main)">
								학습지
							</div>
							<div className="flex h-full w-25 flex-col items-center justify-center text-[1rem] font-semibold">
								<span className="mb-0.75 text-[0.75rem] text-gray-500">
									총 문제수
								</span>
								<span className="text-[1.125rem] text-gray-900">
									{isLoading
										? '-'
										: `${summaryData?.assignQuestionTotalNum ?? 0}개`}
								</span>
							</div>
							<div className="flex h-full w-25 flex-col items-center justify-center text-[1rem] font-semibold">
								<span className="mb-0.75 text-[0.75rem] text-gray-500">
									평균점수
								</span>
								<span className="text-[1.125rem] text-gray-900">
									{isLoading
										? '-'
										: `${summaryData?.assignQuestionAverageScore ?? 0}점`}
								</span>
							</div>
						</div>

						<div className="flex h-17.5 w-77.5 overflow-hidden rounded-md border border-gray-200">
							<div className="flex h-full w-22.5 items-center justify-center bg-(--warning-light) text-[1rem] font-semibold text-(--warning)">
								1:1 질문
							</div>
							<div className="flex h-full w-25 flex-col items-center justify-center text-[1rem] font-semibold">
								<span className="mb-0.75 text-[0.75rem] text-gray-500">
									총 문제수
								</span>
								<span className="text-[1.125rem] text-gray-900">
									{isLoading
										? '-'
										: `${summaryData?.assignPaperTotalNum ?? 0}개`}
								</span>
							</div>
							<div className="flex h-full w-25 flex-col items-center justify-center text-[1rem] font-semibold">
								<span className="mb-0.75 text-[0.75rem] text-gray-500">
									정답률
								</span>
								<span className="text-[1.125rem] text-gray-900">
									{isLoading
										? '-'
										: `${summaryData?.assignPaperCorrectPercent ?? 0}%`}
								</span>
							</div>
						</div>
					</div>

					<div className="flex h-10 items-center border-b border-gray-200">
						{attributes.map((att, index) => (
							<div
								key={att}
								className={`${widths[index]} text-[0.875rem] font-semibold text-gray-400 ${att === '학습지명' ? 'pl-7.5 text-left' : 'text-center'}`}
							>
								{att}
							</div>
						))}
					</div>

					<div className="min-h-0 flex-1 overflow-y-auto">
						{isLoading ? (
							<div className="space-y-2 p-3.75">
								<SkeletonLine className="h-6 w-full" />
								<SkeletonLine className="h-6 w-full" />
								<SkeletonLine className="h-6 w-full" />
								<SkeletonLine className="h-6 w-full" />
							</div>
						) : summaryData && summaryData.solvedAQDto.length === 0 ? (
							<div className="flex h-15 items-center pl-7.5 text-[0.9375rem] font-semibold text-gray-500">
								선택 기간에 출제된 풀이 완료 학습지가 없습니다.
							</div>
						) : (
							summaryData?.solvedAQDto.map((paper, index) => (
								<article
									key={`${paper.title}-${index}`}
									className="flex h-15 items-center border-b border-gray-100"
								>
									<div className="flex w-117.5 items-center pl-7.5 text-[0.9375rem] font-semibold text-gray-700">
										{paper.title}
										{paper.category === 'MULTIPLE' && (
											<span className="ml-2 inline-flex h-5 items-center justify-center rounded-md bg-gray-400 px-2 text-[0.75rem] font-medium text-white">
												자동채점
											</span>
										)}
									</div>
									<div className="w-25 text-center text-[0.9375rem] font-semibold text-gray-600">
										{paper.questionNum}문제
									</div>
									<div className="w-25 text-center text-[0.9375rem] font-semibold text-gray-600">
										{paper.correctPercent}점
									</div>
								</article>
							))
						)}
					</div>
				</div>

				<div className="flex min-h-104 w-107.5 flex-1 flex-col gap-3.75">
					<div className="flex min-h-48 flex-1 flex-col overflow-hidden rounded-lg bg-white shadow-[0_0.2rem_1rem_var(--shadow-default)]">
						<div className="flex h-15 items-center border-b border-gray-200 px-7.5">
							<h3 className="text-[1rem] font-semibold text-gray-800">
								미완료 학습지
							</h3>
						</div>
						<div className="min-h-0 flex-1 overflow-y-auto">
							{isLoading ? (
								<div className="space-y-2 p-3.75">
									<SkeletonLine className="h-6 w-full" />
									<SkeletonLine className="h-6 w-full" />
									<SkeletonLine className="h-6 w-full" />
								</div>
							) : summaryData && summaryData.notSolvedAQDto.length === 0 ? (
								<div className="flex h-15 items-center px-7.5 text-[0.9375rem] font-semibold text-gray-500">
									선택 기간에 출제된 미완료 학습지가 없습니다.
								</div>
							) : (
								summaryData?.notSolvedAQDto.map((paper, index) => (
									<article
										key={`${paper.title}-${index}`}
										className="flex h-15 items-center border-b border-gray-100"
									>
										<div className="w-80 pl-7.5 text-[0.9375rem] font-semibold text-gray-700">
											{cutLongText(paper.title, 14)}
											{paper.category === 'MULTIPLE' && (
												<span className="ml-2 inline-flex h-5 items-center justify-center rounded-md bg-gray-400 px-2 text-[0.75rem] font-medium text-white">
													자동채점
												</span>
											)}
										</div>
										<div className="w-25">
											<span
												className={`inline-flex h-7.5 w-22.5 items-center justify-center rounded-md text-[0.9375rem] font-bold text-white ${paper.assignStatus === 'WAITING' ? 'bg-gray-400' : 'bg-(--main)'}`}
											>
												{paper.assignStatus === 'WAITING'
													? '미제출'
													: '채점 대기'}
											</span>
										</div>
									</article>
								))
							)}
						</div>
					</div>

					<div className="flex min-h-48 flex-1 flex-col overflow-hidden rounded-lg bg-white shadow-[0_0.2rem_1rem_var(--shadow-default)]">
						<div className="flex h-15 items-center border-b border-gray-200 px-7.5">
							<h3 className="text-[1rem] font-semibold text-gray-800">
								제출한 1:1질문
							</h3>
						</div>
						<div className="min-h-0 flex-1 overflow-y-auto">
							{isLoading ? (
								<div className="space-y-2 p-3.75">
									<SkeletonLine className="h-6 w-full" />
									<SkeletonLine className="h-6 w-full" />
									<SkeletonLine className="h-6 w-full" />
								</div>
							) : summaryData && summaryData.solvedPTDto.length === 0 ? (
								<div className="flex h-15 items-center px-7.5 text-[0.9375rem] font-semibold text-gray-500">
									선택 기간에 제출된 1:1질문이 없습니다.
								</div>
							) : (
								summaryData?.solvedPTDto.map((quiz, index) => (
									<article
										key={`${quiz.question}-${index}`}
										className="flex h-15 items-center border-b border-gray-100"
									>
										<div className="w-80 pl-7.5 text-[0.9375rem] font-semibold text-gray-700">
											{cutLongText(quiz.question, 20)}
										</div>
										<div className="w-25 text-[0.9375rem] font-semibold text-gray-600">
											제출됨
										</div>
									</article>
								))
							)}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default HistoryPage;
