export type Team = {
	teamId: number;
	name: string;
	teacherName: string;
	studentNum: number;
	students: (Student & { grade: string })[];
	extended: boolean;
};

export type Student = { id: number; name: string };
export type Grade = { grade: string; students: Student[]; extended: boolean };
