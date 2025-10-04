import styled from "styled-components";
import { useEffect, useState } from "react";

import PreviewQuestions from "../../../../../Teacher/PrepareClass/QuestionPaper/CreateQuestionPaper/SecondStep/PreviewQuestions";
import SelectQuestions from "../../../../../Teacher/PrepareClass/QuestionPaper/CreateQuestionPaper/SecondStep/SelectQeustions";
import AddMoreQuestions from "../../../../PrepareClass/QuestionPaper/CreateQuestionPaper/SecondStep/AddMoreQuestions";

const SecondStepOfWrong = ({
  selectedQuestions,
  setSelectedQuestions,
  setCreateStep,
  sortOption,
  setSortOption,
  selectedChapters,
  quesTypes,
}) => {
  console.log("selectedQuestions", selectedQuestions);
  const [questionMenu, setQuestionMenu] = useState("summary");
  const [numberOfQuestions, setNumberOfQues] = useState({ 하: 0, 중하: 0, 중: 0, 중상: 0, 상: 0 });

  const difficultyToSendOption = { 하: "LOW", 중하: "MEDIUM_LOW", 중: "MEDIUM", 중상: "MEDIUM_HARD", 상: "HARD" };
  const difficultyList = ["하", "중하", "중", "중상", "상"];
  const updateNumOfQues = (questions) => {
    const updatedCounts = { ...numberOfQuestions }; // 기존 상태 복사
    difficultyList.forEach((diff) => {
      updatedCounts[diff] = 0; // 각 난이도의 카운트를 0으로 초기화
    });

    difficultyList.forEach((diff) => {
      questions.forEach((ques) => {
        if (ques.level === difficultyToSendOption[diff]) {
          updatedCounts[diff] += 1;
        }
      });
    });

    setNumberOfQues(updatedCounts); // 상태 업데이트
  };

  useEffect(() => {
    updateNumOfQues(selectedQuestions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedQuestions.length]);

  const QuestionSetModification = () => {
    switch (questionMenu) {
      case "summary":
        return (
          <SelectQuestions
            selectedQuestions={selectedQuestions}
            setSelectedQuestions={setSelectedQuestions}
            setSortOption={setSortOption}
            numberOfQuestions={numberOfQuestions}
          />
        );
      case "addNew":
        return (
          <AddMoreQuestions
            selectedQuestions={selectedQuestions}
            setSelectedQuestions={setSelectedQuestions}
            selectedChapters={selectedChapters}
            paperDifficulty={"중"}
            quesTypes={quesTypes}
            mockIncluded={true}
            setSortOption={setSortOption}
            setQuestionTag={() => {}}
          />
        );
      default:
        return <div>오류입니다.</div>;
    }
  };
  return (
    <CQP.CreationContianer>
      <CQP.SecondStepLeftSection>
        <CQP.CategoryLine>
          <CQP.CategoryBtn onClick={() => setQuestionMenu("summary")} $isSelected={questionMenu === "summary"}>
            학습지 요약
            <CQP.UnderBar $isSelected={questionMenu === "summary"} />
          </CQP.CategoryBtn>
          <CQP.CategoryBtn onClick={() => setQuestionMenu("addNew")} $isSelected={questionMenu === "addNew"}>
            새 문제 추가
            <CQP.UnderBar $isSelected={questionMenu === "addNew"} />
          </CQP.CategoryBtn>
        </CQP.CategoryLine>
        <CQP.TopLine />
        {QuestionSetModification()}
      </CQP.SecondStepLeftSection>
      <PreviewQuestions
        selectedQuestions={selectedQuestions}
        setSelectedQuestions={setSelectedQuestions}
        setCreateStep={setCreateStep}
        sortOption={sortOption}
        setSortOption={setSortOption}
        numberOfQuestions={numberOfQuestions}
      />
    </CQP.CreationContianer>
  );
};

export default SecondStepOfWrong;

const CQP = {
  CreationContianer: styled.div`
    padding: 1.5rem;
    padding-top: 1rem;
    display: flex;
    flex-direction: row;
  `,
  CategorySection: styled.div`
    background-color: white;
    width: 90rem;
    height: 74rem;
    margin-right: 2rem;
    border-radius: 1rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.background};
    overflow: hidden;
  `,
  CategoryLine: styled.div`
    width: 60rem;
    height: 5rem;
    background-color: white;
    display: flex;
  `,
  CategoryBtn: styled.button`
    width: 13rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: ${({ $isSelected }) => ($isSelected ? 600 : 400)};
    position: relative;
    color: ${({ $isSelected, theme }) => ($isSelected ? "black" : theme.colors.unselected)};
  `,
  ConceptBtn: styled.button`
    width: 10rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: ${({ $isSelected }) => ($isSelected ? 600 : 400)};
    position: relative;
    color: ${({ $isSelected, theme }) => ($isSelected ? "black" : theme.colors.unselected)};
    margin-left: auto;
  `,
  UnderBar: styled.div`
    position: absolute;
    bottom: 0%;
    left: 50%;
    transform: translateX(-50%);
    width: ${({ $isSelected }) => ($isSelected ? "9rem" : "0rem")};
    height: 0.25rem;
    background-color: black;
  `,
  TopLine: styled.div`
    position: absolute;
    top: 5rem;
    width: 100%;
    height: 0.05rem;
    background-color: ${({ theme }) => theme.colors.background};
  `,
  /**챕터 선택 영역 */
  ScopeContainer: styled.div`
    width: 90rem;
    height: 71rem;
  `,
  SecondStepLeftSection: styled.div`
    //background-color: white;
    width: 60rem;
    height: 74rem;
    margin-right: 2rem;
    position: relative;
    border-radius: 1rem;

    overflow: hidden;
  `,
};
