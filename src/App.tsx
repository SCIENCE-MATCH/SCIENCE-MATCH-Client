import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import TeacherPage from './pages/teacher/TeacherPage';
import ClassPage from './pages/teacher/class/ClassPage';
import HistoryPage from './pages/teacher/class/HistoryPage';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Login />} />
				<Route path="/login" element={<Login />} />
				<Route path="/signup" element={<SignUp />} />
				<Route path="/teacher" element={<TeacherPage />}>
					<Route index element={<Navigate to="class" replace />} />
					<Route path="class" element={<ClassPage />}>
						<Route index element={<Navigate to="history" replace />} />
						<Route path="history" element={<HistoryPage />} />
					</Route>
					<Route path=":mainTab/:subTab?" element={<>선생 메인</>} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
