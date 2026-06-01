import { useEffect, useState } from 'react';
import { User } from 'lucide-react';
import GroupByClass from './GroupByClass';
import GroupByGrade from './GroupByGrade';
import type { Student, Team, Grade } from '@/types/studentManage';

interface Props {
	setCurrentStudentId: (id: number) => void;
	setStudentInfo: (info: { name: string; grade: string; id: number }) => void;
}

const gradeArr = ['초1','초2','초3','초4','초5','초6','중1','중2','중3','고1','고2','고3'];

const dummyGrades: Grade[] = gradeArr.map((grade) => {
	const gradeStudents: Record<string, Student[]> = {
		초3: [
			{ id: 101, name: '김하늘' },
			{ id: 102, name: '박지우' },
		],
		초4: [
			{ id: 103, name: '이서준' },
			{ id: 104, name: '최유진' },
		],
		중1: [
			{ id: 105, name: '정민재' },
			{ id: 106, name: '한소율' },
		],
		고1: [{ id: 107, name: '윤도현' }],
		고3: [{ id: 108, name: '강예린' }, { id: 109, name: '오세훈' }],
	};

	return {
		grade,
		students: gradeStudents[grade] ?? [],
		extended: grade === '초3',
	};
});

const dummyTeams: Team[] = [
	{
		teamId: 1,
		name: '문해력 A반',
		teacherName: '김선생',
		studentNum: 3,
		extended: true,
		students: [
			{ id: 101, name: '김하늘', grade: '초3' },
			{ id: 103, name: '이서준', grade: '초4' },
			{ id: 105, name: '정민재', grade: '중1' },
		],
	},
	{
		teamId: 2,
		name: '심화 B반',
		teacherName: '이선생',
		studentNum: 4,
		extended: false,
		students: [
			{ id: 102, name: '박지우', grade: '초3' },
			{ id: 104, name: '최유진', grade: '초4' },
			{ id: 106, name: '한소율', grade: '중1' },
			{ id: 107, name: '윤도현', grade: '고1' },
		],
	},
];

const ClassWidget = ({ setCurrentStudentId, setStudentInfo }: Props) => {
	const [grades] = useState<Grade[]>(dummyGrades);
	const [teams] = useState<Team[]>(dummyTeams);
	const [viewTeams, setViewTeams] = useState(false);
	const [selectedStudent, setSelectedStudent] = useState<Student>({
		id: 0,
		name: '',
	});

	const selectStud = (stud: Student, grade: string) => {
		setSelectedStudent(stud);
		setCurrentStudentId(stud.id);
		setStudentInfo({
			name: stud.name,
			grade,
			id: stud.id,
		});
	};

	useEffect(() => {
		if (selectedStudent.id === 0) {
			for (const g of grades) {
				if (g.students.length > 0) {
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
		<div className="flex h-full min-h-full w-50 flex-col items-center overflow-hidden">
			{/* 현재 선택 학생 */}
			<div className="mb-2.5 flex h-12.5 w-full shrink-0 items-center justify-center rounded-[0.3125rem] bg-gray-50 text-[0.9375rem] font-semibold text-gray-700 shadow-[0_0.3125rem_0.625rem_var(--shadow-default)]">
				<User className="mr-1.25 h-3.75 w-3.75" />
				{selectedStudent.name} 학생 수업
			</div>

			{/* 학생/반 목록 */}
			<div className="flex h-full flex-1 flex-col overflow-hidden rounded-md shadow-[0_0.3125rem_0.625rem_var(--shadow-default)]">
				{/* 학년/반 탭 */}
				<div className="flex h-11.25 w-50 shrink-0">
					{(['학년', '반'] as const).map((label) => {
						const isTeamTab = label === '반';
						const isSelected = viewTeams === isTeamTab;
						return (
							<button
								key={label}
								onClick={() => setViewTeams(isTeamTab)}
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

				{viewTeams ? (
					<GroupByClass
						teams={teams}
						selectedStudentId={selectedStudent.id}
						onSelectStudent={(stud) => selectStud(stud, stud.grade)}
					/>
				) : (
					<GroupByGrade
						grades={grades}
						selectedStudentId={selectedStudent.id}
						onSelectStudent={selectStud}
					/>
				)}
			</div>
		</div>
	);
};

export default ClassWidget;
