import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCookie } from "../libs/cookie";

const RoleRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = getCookie("aToken");
    const role = getCookie("role");

    if (token && role) {
      switch (role) {
        case "admin":
          navigate(`/admin`);
          break;
        case "teacher":
          navigate(`/teacher`);
          break;
        case "student":
          navigate(`/student`);
          break;
        default:
          navigate(`/`);
      }
    }
  }, [navigate]);

  return null; // 화면에 아무것도 렌더하지 않음
};

export default RoleRedirect;
