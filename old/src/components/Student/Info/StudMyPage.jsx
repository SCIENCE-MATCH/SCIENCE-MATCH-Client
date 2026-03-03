import styled, { css } from "styled-components";
import useGetStudInfo from "../../../libs/apis/Student/Info/useGetStudInfo";
import { removeCookie } from "../../../libs/cookie";
import { useNavigate } from "react-router";

const StudMyPage = ({ handleClickChangePW }) => {
  localStorage.clear();

  const navigate = useNavigate();
  const handleClickLogoutBtn = () => {
    removeCookie("role");
    removeCookie("aToken");
    removeCookie("rToken");
    navigate("/");
  };

  const { data } = useGetStudInfo();
  if (!data) {
    return (
      <St.Wrapper>
        <St.ContentsWrapper>
          <St.Title>내 정보</St.Title>
          <St.Category>정보를 불러올 수 없습니다.</St.Category>

          <St.LogoutBtn type="button" onClick={handleClickLogoutBtn}>
            로그아웃
          </St.LogoutBtn>
        </St.ContentsWrapper>
      </St.Wrapper>
    );
  }
  const { name, parentNum, phoneNum } = data;

  const STUD_INFO = [
    {
      id: 0,
      category: "이름",
      info: name,
    },
    {
      id: 1,
      category: "학생 ID 및 연락처",
      info: phoneNum,
    },
    {
      id: 2,
      category: "학부모 연락처",
      info: parentNum && `${parentNum.slice(0, 3)}-${parentNum.slice(3, 7)}-${parentNum.slice(7, 12)}`,
    },
    {
      id: 3,
      category: "",
      info: "비밀번호 변경",
    },
  ];

  return (
    <St.Wrapper>
      <St.ContentsWrapper>
        <St.Title>내 정보</St.Title>
        {STUD_INFO.map((infoData) => (
          <St.Contents key={infoData.id}>
            <St.Category>{infoData.category}</St.Category>
            <St.Info $isChangePw={infoData.id === 3} onClick={infoData.id === 3 ? handleClickChangePW : undefined}>
              {infoData.info}
            </St.Info>
          </St.Contents>
        ))}

        <St.LogoutBtn type="button" onClick={handleClickLogoutBtn}>
          로그아웃
        </St.LogoutBtn>
      </St.ContentsWrapper>
    </St.Wrapper>
  );
};

export default StudMyPage;

const St = {
  Wrapper: styled.section`
    max-width: 135rem;
    min-height: 40rem;
    height: calc(100vh - 10.8rem);
    border-radius: 1rem;
    margin: 7rem 10%;
    padding-top: 7.5rem;

    background-color: ${({ theme }) => theme.colors.headerBg};
    @media only screen and (max-width: 900px) {
      height: calc(100vh);
      margin: 0rem;
      border-radius: 0;
      padding-top: 4rem;
      padding-inline: 7.5%;
      font-size: 2.5rem;
      gap: 3rem;
    }
  `,

  ContentsWrapper: styled.article`
    display: flex;
    flex-direction: column;
    width: 20rem;
    margin-left: auto;
    margin-right: auto;
    gap: 3rem;
    @media only screen and (max-width: 900px) {
      width: 100%;
      margin: 0;
    }
  `,

  Title: styled.h2`
    display: none;
    @media only screen and (max-width: 900px) {
      display: flex;
      font-size: 2.5rem;
      margin-bottom: 2rem;
    }
  `,

  Contents: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
  `,

  Category: styled.p`
    font-weight: 600;
    font-size: 1.6rem;
    margin-bottom: 0.8rem;
    margin-left: 0.6rem;
  `,

  Info: styled.p`
    ${({ $isChangePw, theme }) =>
      $isChangePw &&
      css`
        text-align: center;
        width: 14rem;
        border-radius: 0.5rem;
        background-color: ${theme.colors.gray05};
        border: 0.01rem solid ${theme.colors.gray15};
        font-size: 1.5rem;
        font-weight: normal;
        cursor: pointer;
        @media only screen and (max-width: 900px) {
          width: 100%;
        }
      `};
    @media only screen and (max-width: 900px) {
      width: 100%;
    }
    background-color: ${({ theme }) => theme.colors.gray00};
    padding: 1.2rem 1.6rem;
    border-radius: 1.2rem;
    width: 20rem;

    font-weight: 500;
    font-size: 1.6rem;
    line-height: 1.936rem;
  `,

  LogoutBtn: styled.button`
    padding: 1.2rem 1.6rem;
    border-radius: 1.2rem;
    background-color: ${({ theme }) => theme.colors.whiteWarning};
    color: ${({ theme }) => theme.colors.warning};
    border: 0.01rem solid ${({ theme }) => theme.colors.softWarning};
    font-size: 1.5rem;
    font-weight: bold;
    width: 100%;
  `,
};
