import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignUp from "./pages/Signup";
import Admin from "./pages/Admin";
import Teacher from "./pages/Teacher";
import LogIn from "./pages/LogIn";
import Student from "./pages/Student";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRedirect from "./components/RoleRedirect";

const Router = () => {
  return (
    <BrowserRouter>
      {/* 로그인 상태라면 로그인 페이지 진입 시 자동 리다이렉트 */}
      <RoleRedirect />

      <Routes>
        <Route path={`/signup`} element={<SignUp />} />

        <Route path={`/admin`} element={<ProtectedRoute element={<Admin />} allowedRoles={["admin"]} />} />
        <Route path={`/teacher`} element={<ProtectedRoute element={<Teacher />} allowedRoles={["teacher"]} />} />
        <Route path={`/student`} element={<ProtectedRoute element={<Student />} allowedRoles={["student"]} />} />

        {/* 로그인 페이지 */}
        <Route path={`/`} element={<LogIn />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
