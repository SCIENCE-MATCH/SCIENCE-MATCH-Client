import Button from "@/components/common/Button";
import TextInput from "@/components/common/TextInput";
import Logo from "@/components/domain/Logo";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [loginId, setLoginId] = useState("");
  const [loginPw, setLoginPw] = useState("");
  return (
    <div className="flex flex-col justify-center items-center gap-4 overflow-x-visible" style={{ minHeight: "90vh" }}>
      <Logo className="text-5xl!" />
      <TextInput
        className="border-2 border-border-normal rounded-full w-90 h-12 px-4 title-s-bold"
        style={{ borderColor: loginId === "" ? "" : "var(--gray-800)" }}
        type="email"
        placeholder="이메일"
        value={loginId}
        onChange={(e) => setLoginId(e.target.value)}
      />
      <TextInput
        className="border-2 border-border-normal rounded-full w-90 h-12 px-4 title-s-bold"
        style={{ borderColor: loginPw === "" ? "" : "var(--gray-800)" }}
        type="password"
        placeholder="비밀번호"
        value={loginPw}
        onChange={(e) => setLoginPw(e.target.value)}
      />
      <div className="flex flex-row gap-2">
        <Button
          kind="ghost"
          color="default"
          className="h-auto rounded-md w-25 py-0.5 body-l-bold text-text-sub"
          onClick={() => navigate("/signup")}
        >
          회원가입
        </Button>
        <Button kind="ghost" color="default" className="h-auto rounded-md w-25 py-0.5 body-l-bold">
          로그인
        </Button>
      </div>
    </div>
  );
};

export default Login;
