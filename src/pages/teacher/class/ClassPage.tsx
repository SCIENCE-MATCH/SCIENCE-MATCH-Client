import { Outlet } from 'react-router-dom';
import StudentsAndClass from '../StudentAndClass';
import { useState } from 'react';

const ClassPage = () => {
	const [studentInfo, setStudentInfo] = useState<{
		id: number | null;
		name: string;
		grade: string;
	}>({ id: null, name: '', grade: '' });

	const setCurrentStudentId = (id: number) => {
		setStudentInfo((prev) => ({ ...prev, id }));
	};

	const handleSetStudentInfo = (info: {
		name: string;
		grade: string;
		id: number;
	}) => {
		setStudentInfo(info);
	};

	return (
		<div className="flex flex-row gap-4">
			<StudentsAndClass
				setCurrentStudentId={setCurrentStudentId}
				setStudentInfo={handleSetStudentInfo}
			/>
			<Outlet context={{ studentInfo }} />
		</div>
	);
};

export default ClassPage;
