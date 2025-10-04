import styled, { css } from "styled-components";
import usePostQuestionPaper from "../../../libs/apis/Student/QuestionPaper/postQuestionPaper";
import { useEffect } from "react";

const PageLayout = ({ handleClickedCloseBtn, isCompleted, children, id, input, questionNum }) => {
  const { postQuestionPaper } = usePostQuestionPaper();
  const handleClickSubmitBtn = () => {
    postQuestionPaper(input, id, questionNum, handleClickedCloseBtn);
  };
  useEffect(() => {
    const handlePopState = (e) => {
      e.preventDefault();
      handleClickedCloseBtn(); // 뒤로가기 대신 닫기 실행
      window.history.pushState(null, "", window.location.href); // 뒤로가기 막고 현재 페이지 유지
    };

    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [handleClickedCloseBtn]);
  return (
    <St.Wrapper $isCompleted={isCompleted}>
      <St.ContentsWrapper $isCompleted={isCompleted}>{children}</St.ContentsWrapper>

      <St.BtnWrapper>
        <St.CloseBtn type="button" onClick={handleClickedCloseBtn}>
          닫기
        </St.CloseBtn>
        {!isCompleted && (
          <St.SubmitBtn type="submit" onClick={handleClickSubmitBtn}>
            제출
          </St.SubmitBtn>
        )}
      </St.BtnWrapper>
    </St.Wrapper>
  );
};

export default PageLayout;

const btnStyle = css`
  padding: 0.5rem 3.7rem;

  border-radius: 1rem;

  color: ${({ theme }) => theme.colors.headerBg};
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 2.9rem;
`;

const St = {
  Wrapper: styled.article`
    display: flex;
    flex-direction: column;

    padding: ${({ $isCompleted }) => ($isCompleted ? css`6rem 4.4rem 3.2rem` : css`2.1rem 1.5rem`)};

    height: calc(100vh - 10.8rem);

    background-color: ${({ theme }) => theme.colors.headerBg};
    border-radius: 1rem;
    @media only screen and (max-width: 900px) {
      height: calc(100vh - 7rem);
      margin: 0rem;
      border-radius: 0;
      padding-top: 4rem;
      padding-inline: 5%;
      padding-bottom: 8rem;
    }
  `,

  ContentsWrapper: styled.article`
    display: grid;
    ${({ $isCompleted }) =>
      $isCompleted
        ? css`
            grid-template-columns: 0.7fr 1fr;

            margin-bottom: 3.2rem;
          `
        : css`
            grid-template-columns: repeat(2, 1fr);

            margin: 0 0 3.5rem 0.9rem;
          `};

    @media only screen and (max-width: 600px) {
      display: flex;
      grid-template-columns: none;
      flex-direction: column;
      margin: 0;
      gap: 2rem;
      height: 100%;
    }
  `,

  BtnWrapper: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: end;

    width: 100%;
    @media only screen and (max-width: 900px) {
      position: fixed;
      bottom: 9rem;
      width: 90%;
    }
  `,

  CloseBtn: styled.button`
    ${btnStyle}

    background-color: ${({ theme }) => theme.colors.warning};
    @media only screen and (max-width: 900px) {
      display: none;
    }
  `,

  SubmitBtn: styled.button`
    ${btnStyle}

    background-color: ${({ theme }) => theme.colors.mainColor};
    @media only screen and (max-width: 900px) {
      margin-inline: auto;
    }
  `,
};
