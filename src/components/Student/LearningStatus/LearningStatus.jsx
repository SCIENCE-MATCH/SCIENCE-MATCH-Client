import styled from "styled-components";
import MonthlyReport from "./RightSide/MonthlyReport";
import WeeklyStatus from "./LeftSide/WeeklyStatus";
import useGetStudentSummary from "../../../libs/apis/Student/Summary/useGetStudentSummary";

const LearningStatus = () => {
  localStorage.clear();
  const { data } = useGetStudentSummary();
  return (
    <St.Wrapper>
      <WeeklyStatus data={data} />
      <MonthlyReport data={data} />
    </St.Wrapper>
  );
};

export default LearningStatus;

const St = {
  Wrapper: styled.section`
    display: grid;
    align-items: center;
    grid-template-columns: repeat(2, 1fr);

    min-height: calc(100vh - 10.8rem);
    margin: 1.9rem 15.5rem;

    background-color: ${({ theme }) => theme.colors.headerBg};
    @media only screen and (max-width: 900px) {
      margin: 0;
      display: flex;
      flex-direction: column;
      margin-top: 4rem;
      padding: 0 5%;
    }
  `,
};
