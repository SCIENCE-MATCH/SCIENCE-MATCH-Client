import styled from "styled-components";
import ResolvedQuestionGraph from "./ResolvedQuestionGraph";
const WeeklyStatus = ({ data }) => {
  return (
    <St.Wrapper>
      <St.WeeklyWrapper>
        <St.Title>이번 주 현황</St.Title>

        <St.SummaryWrapper>
          <St.LeftSum>
            <St.Desc>문제 수</St.Desc>
            <St.SumText>{data.totalQuestions}문제</St.SumText>
          </St.LeftSum>

          <St.RightSum>
            <St.Desc>정답률</St.Desc>
            <St.SumText>
              {data.totalQuestions === 0 ? "0%" : `${((data.correctAnswers / data.totalQuestions) * 100).toFixed(1)}%`}
            </St.SumText>
          </St.RightSum>
        </St.SummaryWrapper>
      </St.WeeklyWrapper>

      <St.MonthlyQuestionWrapper>
        <St.Title>최근 한달간 푼 문제</St.Title>
        <ResolvedQuestionGraph data={data} />
      </St.MonthlyQuestionWrapper>
    </St.Wrapper>
  );
};

export default WeeklyStatus;

const St = {
  Wrapper: styled.article`
    display: flex;
    flex-direction: column;
    justify-content: center;

    margin: 4.3rem 0 5.9rem 9rem;
    gap: 9.1rem;
    @media only screen and (max-width: 900px) {
      width: 100%;
      margin: 0;
      justify-content: flex-start;
      gap: 4rem;
    }
  `,

  WeeklyWrapper: styled.article`
    display: flex;
    flex-direction: column;
    justify-content: center;

    gap: 3.2rem;
  `,

  Title: styled.p`
    font-weight: 600;
    font-size: 2.5rem;
  `,

  SummaryWrapper: styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;

    padding: 1rem 0;

    border: 0.2rem solid ${({ theme }) => theme.colors.main20};
    border-radius: 1.5rem;
    @media only screen and (max-width: 900px) {
      padding: 0.75rem 0;
    }
  `,

  LeftSum: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 1rem 0;
    gap: 0.5rem;

    @media only screen and (max-width: 900px) {
      padding: 0.5rem 0;
    }
  `,

  RightSum: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 1rem 0;
    gap: 0.5rem;
    border-left: 0.2rem solid ${({ theme }) => theme.colors.main20};

    @media only screen and (max-width: 900px) {
      padding: 0.5rem 0;
    }
  `,
  Desc: styled.p`
    font-size: 2rem;
    font-weight: 500;
    line-height: 3.1rem;
  `,

  SumText: styled.p`
    font-size: 2.5rem;
    font-weight: 700;
    line-height: 3.3rem;
  `,

  MonthlyQuestionWrapper: styled.article`
    display: flex;
    flex-direction: column;
    justify-content: center;

    gap: 3.2rem;
  `,
};
