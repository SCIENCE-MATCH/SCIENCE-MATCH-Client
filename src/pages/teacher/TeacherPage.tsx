import { Outlet } from 'react-router-dom';
import TeacherHeader from './TeacherHeader';

const TeacherPage = () => {
	return (
		<>
			<TeacherHeader />
			<div
				className="pt-29 w-337.5 min-h-100 
				align-self-start
				scrolltrack-hide"
				style={{ height: 'calc(100vh - 50px)' }}
			>
				<Outlet />
			</div>
		</>
	);
};

export default TeacherPage;
