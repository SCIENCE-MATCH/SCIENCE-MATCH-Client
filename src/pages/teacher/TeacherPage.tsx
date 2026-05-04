import { Outlet } from 'react-router-dom';
import TeacherHeader from './TeacherHeader';

const TeacherPage = () => {
	return (
		<>
			<TeacherHeader />
			<div
				className="mt-26 w-337.5 overflow-y-auto overflow-x-hidden
                scrolltrack-hide"
				style={{ height: 'calc(100vh - 130px)' }}
			>
				<Outlet />
			</div>
		</>
	);
};

export default TeacherPage;
