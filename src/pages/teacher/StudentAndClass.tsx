import { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Search, User, X } from 'lucide-react';

type Student = { id: number; name: string };
type Grade = { grade: string; students: Student[]; extended: boolean };
type Team = {
	teamId: number;
	name: string;
	teacherName: string;
	studentNum: number;
	students: (Student & { grade: string })[];
	extended: boolean;
};

interface Props {
	setCurrentStudentId: (id: number) => void;
	setStudentInfo: (info: { name: string; grade: string; id: number }) => void;
}

const gradeArr = [
	'초1',
	'초2',
	'초3',
	'초4',
	'초5',
	'초6',
	'중1',
	'중2',
	'중3',
	'고1',
	'고2',
	'고3',
];
const emptyGrades = (): Grade[] =>
	gradeArr.map((grade) => ({ grade, students: [], extended: false }));

const StudentsAndClass = ({ setCurrentStudentId, setStudentInfo }: Props) => {
	const [grades, setGrades] = useState<Grade[]>(emptyGrades());
	const [gradesToRender, setGTR] = useState<Grade[]>([]);
	const [teams, setTeams] = useState<Team[]>([]);
	const [teamsToRender, setTeamsToRender] = useState<Team[]>([]);
	const [viewTeams, setViewTeams] = useState(false);
	const [viewSearchBar, setViewSearchBar] = useState(false);
	const [nameSearchKey, setNameSearchKey] = useState('');
	const [selectedStudent, setSelectedStudent] = useState<Student>({
		id: 0,
		name: '',
	});

	const openSearchBar = () => {
		setViewSearchBar(true);
		setNameSearchKey('');
	};
	const closeSearchBar = () => {
		setViewSearchBar(false);
		setNameSearchKey('');
	};

	const extendGrade = (grade: Grade) => {
		setGrades((prev) =>
			prev.map((g) =>
				g.grade === grade.grade ? { ...g, extended: !g.extended } : g,
			),
		);
	};
	const extendTeam = (team: Team) => {
		setTeams((prev) =>
			prev.map((t) =>
				t.teamId === team.teamId ? { ...t, extended: !t.extended } : t,
			),
		);
	};
	const extendAll = () => {
		if (viewTeams)
			setTeams((prev) => prev.map((t) => ({ ...t, extended: true })));
		else setGrades((prev) => prev.map((g) => ({ ...g, extended: true })));
	};
	const closeAll = () => {
		setTeams((prev) => prev.map((t) => ({ ...t, extended: false })));
		setGrades((prev) =>
			prev.map((g) => ({
				...g,
				extended: g.students.some((s) => s.id === selectedStudent.id),
			})),
		);
	};
	const selectStud = (stud: Student, grade: Grade | { grade: string }) => {
		setSelectedStudent(stud);
		setCurrentStudentId(stud.id);
		setStudentInfo({
			name: stud.name,
			grade: (grade as Grade).grade,
			id: stud.id,
		});
	};

	useEffect(() => {
		if (nameSearchKey === '') {
			setGTR(grades);
			setTeamsToRender(teams);
		} else if (viewTeams) {
			setTeamsToRender(
				teams.filter(
					(t) =>
						t.name.includes(nameSearchKey) ||
						t.teacherName.includes(nameSearchKey),
				),
			);
		} else {
			setGTR(
				grades
					.map((g) => {
						const filtered = g.students.filter((s) =>
							s.name.includes(nameSearchKey),
						);
						return filtered.length > 0
							? { ...g, students: filtered, extended: true }
							: null;
					})
					.filter(Boolean) as Grade[],
			);
		}
	}, [grades, teams, nameSearchKey, viewTeams]);

	useEffect(() => {
		if (selectedStudent.id === 0) {
			for (const g of grades) {
				if (g.students.length > 0) {
					extendGrade(g);
					setSelectedStudent(g.students[0]);
					setCurrentStudentId(g.students[0].id);
					setStudentInfo({
						name: g.students[0].name,
						grade: g.grade,
						id: g.students[0].id,
					});
					break;
				}
			}
		}
	}, [grades]);

	return (
		<div className="flex h-full w-50 flex-col items-center">
			{/* 현재 선택 학생 */}
			<div className="mb-2.5 flex h-12.5 w-full items-center justify-center rounded-[0.3125rem] bg-gray-50 text-[0.9375rem] font-semibold text-gray-700 shadow-[0_0.3125rem_0.625rem_var(--shadow-default)]">
				<User className="mr-1.25 h-3.75 w-3.75" />
				{selectedStudent.name} 학생 수업
			</div>

			{/* 학생/반 목록 */}
			<div className="flex w-50 flex-col rounded-md shadow-[0_0.3125rem_0.625rem_var(--shadow-default)]">
				{/* 학년/반 탭 */}
				<div className="flex h-11.25 w-50">
					{(['학년', '반'] as const).map((label) => {
						const isTeamTab = label === '반';
						const isSelected = viewTeams === isTeamTab;
						return (
							<button
								key={label}
								onClick={() => {
									isTeamTab ? setViewTeams(true) : setViewTeams(false);
									closeAll();
								}}
								className={[
									'w-1/2 h-full text-[1rem] font-medium border-gray-200',
									isSelected
										? 'bg-white border border-b-0 font-bold'
										: 'bg-gray-50 border-b',
								].join(' ')}
							>
								{label}
							</button>
						);
					})}
				</div>

				{/* 검색바 / 전체열기+검색 버튼 */}
				<div className="flex h-12.5 w-full items-center justify-center border-x border-gray-200 bg-white">
					{viewSearchBar ? (
						<div className="flex h-10 w-50 overflow-hidden bg-white text-[0.9375rem] font-medium">
							<div className="flex h-10 w-8.75 items-center justify-center text-gray-400">
								<Search className="h-[0.78125rem] w-[0.78125rem]" />
							</div>
							<input
								value={nameSearchKey}
								onChange={(e) => setNameSearchKey(e.target.value)}
								maxLength={10}
								placeholder={viewTeams ? '반 / 선생님 이름' : '학생 이름'}
								className="h-10 flex-1 border-none text-[0.9375rem] font-medium outline-none"
							/>
							<button
								onClick={closeSearchBar}
								className="flex h-10 w-8.75 items-center justify-center text-gray-400"
							>
								<X className="h-[0.78125rem] w-[0.78125rem]" />
							</button>
						</div>
					) : (
						<>
							<button
								onClick={extendAll}
								className="mx-1.25 h-8 w-20 rounded-md border border-gray-200 bg-gray-50 text-[0.8125rem]"
							>
								전체 열기
							</button>
							<button
								onClick={openSearchBar}
								className="mx-1.25 h-8 w-20 rounded-md border border-gray-200 bg-gray-50 text-[0.8125rem]"
							>
								검색
							</button>
						</>
					)}
				</div>

				{/* 목록 */}
				<div className="flex min-h-100 h- w-50 flex-col overflow-hidden rounded-b-md border border-t-0 border-gray-200 scrollbar-thin scrollbar-track-gray-50 scrollbar-thumb-gray-400 hover:overflow-y-auto hover:scrollbar-thumb-(--main)">
					{viewTeams
						? teamsToRender.map((team) => (
								<div key={team.teamId} className="flex flex-col">
									<div
										onClick={() => extendTeam(team)}
										className="flex h-12.5 w-50 cursor-pointer items-center border-b border-b-gray-200 bg-gray-50"
									>
										<button className="h-12.5 w-10 text-xl hover:text-(--main)">
											{team.extended ? (
												<ChevronDown className="mx-auto h-[1.09375rem] w-[1.09375rem]" />
											) : (
												<ChevronRight className="mx-auto h-[1.09375rem] w-[1.09375rem]" />
											)}
										</button>
										<span className="ml-1.25 text-[0.9375rem] font-bold">
											{team.name}
										</span>
										<span className="ml-auto mr-5 text-[0.9375rem] font-medium text-gray-500">
											{team.studentNum}명
										</span>
									</div>
									{team.extended &&
										team.students.map((stud) => (
											<div
												key={stud.id}
												onClick={() => selectStud(stud, stud)}
												className="flex h-13.75 w-50 cursor-pointer items-center border-b border-b-gray-50 bg-white pl-6.25"
											>
												<span
													className={`ml-1.25 text-[0.9375rem] ${selectedStudent.id === stud.id ? 'font-bold text-(--main)' : 'font-normal text-gray-700'}`}
												>
													{stud.name}
												</span>
											</div>
										))}
								</div>
							))
						: gradesToRender.map(
								(grade) =>
									grade.students.length > 0 && (
										<div key={grade.grade} className="flex flex-col">
											<div
												onClick={() => extendGrade(grade)}
												className="flex h-12.5 w-50 cursor-pointer items-center border-b border-b-gray-200 bg-gray-50"
											>
												<button className="h-12.5 w-10 text-xl hover:text-(--main)">
													{grade.extended ? (
														<ChevronDown className="mx-auto h-[1.09375rem] w-[1.09375rem]" />
													) : (
														<ChevronRight className="mx-auto h-[1.09375rem] w-[1.09375rem]" />
													)}
												</button>
												<span className="ml-1.25 text-[0.9375rem] font-bold">
													{grade.grade}
												</span>
												<span className="ml-auto mr-5 text-[0.9375rem] font-medium text-gray-500">
													{grade.students.length}명
												</span>
											</div>
											{grade.extended &&
												grade.students.map((stud) => (
													<div
														key={stud.id}
														onClick={() => selectStud(stud, grade)}
														className="flex h-13.75 w-50 cursor-pointer items-center border-b border-b-gray-50 bg-white pl-6.25"
													>
														<span
															className={`ml-1.25 text-[0.9375rem] ${selectedStudent.id === stud.id ? 'font-bold text-(--main)' : 'font-normal text-gray-700'}`}
														>
															{stud.name}
														</span>
													</div>
												))}
										</div>
									),
							)}
				</div>
			</div>
		</div>
	);
};

export default StudentsAndClass;
