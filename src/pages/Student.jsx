import { useState } from "react";
import StudentHeader from "../components/Student/StudentHeader";
import styled from "styled-components";
import LearningStatus from "../components/Student/LearningStatus/LearningStatus";
import StudMyPage from "../components/Student/Info/StudMyPage";
import ChangePwModal from "../components/Student/Modal/ChangePwModal";
import PaperTest from "../components/Student/PaperTest/PaperTest";
import QuestionPaper from "../components/Student/QuestionPaper/QuestionPaper";

export const HEADER_DATA = ["학습 현황", "학습지", "1:1 질문", "내 정보"];

const Student = () => {
  const [clickedList, setClickedList] = useState("학습 현황");
  const [modalOn, setModalOn] = useState(false);

  const handleClickList = (value) => {
    setClickedList(value);
  };

  const handleClickChangePW = () => {
    setModalOn(true);
  };

  const handleReturnCom = (clickedList) => {
    switch (clickedList) {
      case HEADER_DATA[0]:
        return <LearningStatus />;
      case HEADER_DATA[1]:
        return <QuestionPaper />;
      case HEADER_DATA[2]:
        return <PaperTest />;
      case HEADER_DATA[3]:
        return <StudMyPage handleClickChangePW={handleClickChangePW} />;
      default:
        break;
    }
  };

  return (
    <St.Wrapper>
      <StudentHeader clickedList={clickedList} handleClickList={handleClickList} />
      {handleReturnCom(clickedList)}

      {modalOn && <ChangePwModal setModalOn={setModalOn} />}
    </St.Wrapper>
  );
};

const St = {
  Wrapper: styled.div`
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow-y: auto;

    background-color: ${({ theme }) => theme.colors.brightGray};

    @media only screen and (max-width: 900px) {
      background-color: transparent;
    }
  `,
};

export default Student;
