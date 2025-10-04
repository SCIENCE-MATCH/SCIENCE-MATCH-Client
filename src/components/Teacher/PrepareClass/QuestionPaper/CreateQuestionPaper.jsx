import React, { useState, useEffect } from "react";
import styled from "styled-components";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import FirstStep from "./CreateQuestionPaper/FirstStep/FirstStep";
import SecondStep from "./CreateQuestionPaper/SecondStep/SecondStep";
import ThirdStep from "./CreateQuestionPaper/ThirdStep/ThirdStep";

import usePostGetQuestions from "../../../../libs/apis/Teacher/Question/postGetQuestions";
import usePostGetConcepts from "../../../../libs/apis/Teacher/Concept/postGetConcepts";
import usePostGetQuesByNum from "../../../../libs/apis/Teacher/Question/Mock/postGetQuesByNum";
import usePostGetQuesByChap from "../../../../libs/apis/Teacher/Question/Mock/postGetQuesByChap";

const CreateQuestionPaper = ({ closeModal }) => {
  const { questionData, getQuestions } = usePostGetQuestions(); //챕터로 문제 조회
  const { conceptData, getConcepts } = usePostGetConcepts(); //개념(이미지) 조회
  const { questionsByNum, getQuesByNum } = usePostGetQuesByNum(); //모의고사 번호로 문제 조회
  const { mockQuestionsByChap, getQuesByChap } = usePostGetQuesByChap(); //모의고사 단원으로 문제 조회
  useEffect(() => {
    setSelectedConcepts(conceptData);
  }, [conceptData]);

  const [createStep, setCreateStep] = useState(1);
  const [simpleChapter, setSimpleChapters] = useState([]);
  const [selectedChapters, setSelectedChapters] = useState([]);
  const [preventNext, setPreventNextLevel] = useState(true);
  const [isOnlyConcept, setIsOnlyConcept] = useState(false);

  const [mockList, setMockList] = useState([]); //모의고사 배열
  const [mockChapters, setMockChapters] = useState([]); //단원으로 모의고사 선택시 필요한 배열

  //Step3 변수들
  const [title, setTitle] = useState("");
  const [makerName, setMakerName] = useState("");
  const [paperGrade, setPaperGrade] = useState("초3-1");

  //챕터 받아오기
  const [school, setSchool] = useState("초");
  const [grade, setGrade] = useState("3");
  const [semester, setSemester] = useState("1");

  useEffect(() => {
    if (mockList.length === 0) setSelectedQuestions([]);
    setPreventNextLevel(true);
    switch (createStep) {
      case 1:
        if (mockList.some((mock) => mock.selected)) setPreventNextLevel(false);
        else if (selectedChapters.length === 0) setPreventNextLevel(true);
        else setPreventNextLevel(false);
        break;
      case 2:
        if (selectedQuestions.length === 0) setPreventNextLevel(true);
        break;
      case 3:
        if ("") setPreventNextLevel(false);
        break;
      default:
        break;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedChapters, mockList]);

  const [activeMenu, setActiveMenu] = useState("normal");
  const [questionMenu, setQuestionMenu] = useState("summary");
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [sortOption, setSortOption] = useState("default");
  const [selectedConcepts, setSelectedConcepts] = useState([]);
  const [selectedConceptIds, setSelectedConceptIds] = useState([]);
  const [questionTag, setQuestionTag] = useState("NORMAL");

  const handleGetQuestionByChapter = async () => {
    const sortedChapters = selectedChapters.sort((a, b) => (a.id > b.id ? 1 : -1));
    setSelectedChapters(sortedChapters);

    await getQuestions(sortedChapters, quesNum, paperDifficulty, quesTypes, mockIncluded === "모의고사 포함");
  };

  useEffect(() => {
    const sortedQuestions = questionData.sort((a, b) => a.chapterId - b.chapterId);
    setSelectedQuestions(sortedQuestions);
  }, [questionData]);

  const handleGetQuestionOfMock = async (byChap, mock, score) => {
    if (byChap)
      await getQuesByChap(
        mock.map((m) => m.csatId),
        selectedChapters.map((c) => c.id),
        score
      );
    else await getQuesByNum(mock, score);
  };
  useEffect(() => {
    if (questionsByNum.length > 0) {
      setSelectedQuestions(questionsByNum);
    }
  }, [questionsByNum]);
  useEffect(() => {
    if (mockQuestionsByChap.length > 0) {
      setSelectedQuestions(mockQuestionsByChap);
    }
  }, [mockQuestionsByChap]);

  const [quesNum, setQuesNum] = useState(25);
  const [paperDifficulty, setPaperDifficulty] = useState("중");
  const [quesTypes, setQuesTypes] = useState(["MULTIPLE", "SUBJECTIVE", "DESCRIPTIVE"]);
  const [mockIncluded, setMockIncluded] = useState("모의고사 포함");

  const createPaperSequence = () => {
    switch (createStep) {
      case 1:
        return "학습지 종류 및 범위 선택";
      case 2:
        return "학습지 상세 편집";
      case 3:
        return "학습지 설정";
      default:
        return "오류";
    }
  };

  useEffect(() => {
    if (selectedQuestions.length > 0) {
      if (selectedQuestions[0].page) {
        const includedPages = selectedQuestions.map((ques) => ques.page);
        includedPages.sort((a, b) => b - a); // 내림차순 정렬
        setTitle(`${selectedBook.title}_${includedPages[includedPages.length - 1]}p~${includedPages[0]}p`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedQuestions]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [localBookChapters, setLocalBookChapters] = useState([]);
  const [addBlank, setAddBlank] = useState(false);

  const [numberOfQuestions, setNumberOfQues] = useState({ 하: 0, 중하: 0, 중: 0, 중상: 0, 상: 0 });

  const RenderSteps = () => {
    switch (createStep) {
      case 1:
        return (
          <FirstStep
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            setSchool={setSchool}
            setSemester={setSemester}
            setGrade={setGrade}
            simpleChapter={simpleChapter}
            setSimpleChapters={setSimpleChapters}
            setSelectedChapters={setSelectedChapters}
            selectedBook={selectedBook}
            setSelectedBook={setSelectedBook}
            localBookChapters={localBookChapters}
            setLocalBookChapters={setLocalBookChapters}
            selectedQuestions={selectedQuestions}
            setSelectedQuestions={setSelectedQuestions}
            setPaperGrade={setPaperGrade}
            mockList={mockList}
            setMockList={setMockList}
            mockChapters={mockChapters}
            setMockChapters={setMockChapters}
            setSelectedConceptIds={setSelectedConceptIds}
            getConcepts={getConcepts}
            conceptData={conceptData}
            setSelectedConcepts={setSelectedConcepts}
            quesNum={quesNum}
            setQuesNum={setQuesNum}
            quesTypes={quesTypes}
            setQuesTypes={setQuesTypes}
            mockIncluded={mockIncluded}
            setMockIncluded={setMockIncluded}
            paperDifficulty={paperDifficulty}
            setPaperDifficulty={setPaperDifficulty}
            selectedChapters={selectedChapters}
            setCreateStep={setCreateStep}
            preventNext={preventNext}
            handleGetQuestionByChapter={handleGetQuestionByChapter}
            handleGetQuestionOfMock={handleGetQuestionOfMock}
            setIsOnlyConcept={setIsOnlyConcept}
          />
        );
      case 2:
        return (
          <SecondStep
            questionMenu={questionMenu}
            setQuestionMenu={setQuestionMenu}
            selectedQuestions={selectedQuestions}
            setSelectedQuestions={setSelectedQuestions}
            setCreateStep={setCreateStep}
            sortOption={sortOption}
            setSortOption={setSortOption}
            numberOfQuestions={numberOfQuestions}
            setNumberOfQues={setNumberOfQues}
            activeMenu={activeMenu}
            selectedChapters={selectedChapters}
            paperDifficulty={paperDifficulty}
            quesTypes={quesTypes}
            mockIncluded={mockIncluded}
            setQuestionTag={setQuestionTag}
            simpleChapter={simpleChapter}
            setSelectedConcepts={setSelectedConcepts}
            selectedConceptIds={selectedConceptIds}
            setSelectedConceptIds={setSelectedConceptIds}
            addBlank={addBlank}
            setAddBlank={setAddBlank}
          />
        );
      case 3:
        return (
          <ThirdStep
            closeModal={closeModal}
            selectedQuestions={selectedQuestions}
            selectedConcepts={selectedConcepts}
            title={title}
            setTitle={setTitle}
            makerName={makerName}
            setMakerName={setMakerName}
            paperGrade={paperGrade}
            setPaperGrade={setPaperGrade}
            setCreateStep={setCreateStep}
            school={school}
            grade={grade}
            semester={semester}
            questionTag={questionTag}
            level={paperDifficulty}
            sortOption={sortOption}
            addBlank={addBlank}
            setAddBlank={setAddBlank}
            isOnlyConcept={isOnlyConcept}
          />
        );
      default:
        return <div>오류</div>;
    }
  };

  useEffect(() => {
    setSelectedBook(null);
    setSelectedQuestions([]);
    setSelectedChapters([]);
    setTitle("");
    if (activeMenu === "textbook") setQuestionTag("TEXT_BOOK");
    else if (activeMenu === "mock") setQuestionTag("MOCK_EXAM");
    else setQuestionTag("NORMAL");
  }, [activeMenu]);

  useEffect(() => {
    const getKoreanGrade = (school, grade, semester) => {
      if (isNaN(grade)) return `${grade.slice[(0, 1)]}${semester}`;
      else return `${school} ${grade}-${semester}`;
    };
    setPaperGrade(getKoreanGrade(school, grade, semester));
  }, [school, grade, semester]);
  return (
    <CQP.ModalOverlay>
      <CQP.Modal>
        <CQP.NavigationBar>
          <CQP.StepBox>STEP {createStep}</CQP.StepBox>
          <CQP.StepDescipt>{createPaperSequence()}</CQP.StepDescipt>
          <CQP.StepSpotBox>
            <CQP.StepSpot $isOnStep={createStep === 1}>① 범위 선택</CQP.StepSpot>
            <CQP.StepSpot $isOnStep={createStep === 2}>② 상세 편집</CQP.StepSpot>
            <CQP.StepSpot $isOnStep={createStep === 3}>③ 구성 설정</CQP.StepSpot>
          </CQP.StepSpotBox>
          <CQP.Closebutton onClick={closeModal}>
            <FontAwesomeIcon icon={faXmark} /> 닫기
          </CQP.Closebutton>
        </CQP.NavigationBar>
        {RenderSteps()}
      </CQP.Modal>
    </CQP.ModalOverlay>
  );
};

export default CreateQuestionPaper;

const modalWidth = 135;
const CQP = {
  ModalOverlay: styled.div`
    z-index: 10; /* Ensure the dropdown is above other elements */
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5); /* 50% 불투명도 설정 */
    display: flex;
    justify-content: center;
    align-items: center;
  `,
  Modal: styled.div`
    background: ${({ theme }) => theme.colors.brightGray};
    border-radius: 0.5rem;
    box-shadow: 0 0 1rem rgba(0, 0, 0, 0.3);
    width: ${modalWidth}rem;
    height: 81.5rem;
  `,
  NavigationBar: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    width: ${modalWidth}rem;
    height: 5rem;
  `,
  StepBox: styled.div`
    color: black;
    width: 7rem;
    height: 5rem;
    font-size: 1.5rem;
    font-weight: bold;
    margin-left: 2rem;
    align-content: center; /* 수직 중앙 정렬 */
    color: ${({ theme }) => theme.colors.stepLabel};
  `,
  StepDescipt: styled.div`
    height: 5rem;
    font-size: 1.8rem;
    font-weight: bold;
    align-content: center; /* 수직 중앙 정렬 */
  `,
  StepSpotBox: styled.div`
    display: flex;
    flex-direction: row;
    margin-left: auto;
  `,
  StepSpot: styled.div`
    font-size: ${({ $isOnStep }) => ($isOnStep ? "1.6rem" : "1.4rem")};
    color: ${({ $isOnStep, theme }) => ($isOnStep ? "black" : theme.colors.unselected)};
    margin-left: 0.75rem;
    font-weight: bold;
  `,
  Closebutton: styled.button`
    width: 8rem;
    height: 4rem;
    border-radius: 0.5rem;
    font-size: 1.8rem;
    font-weight: bold;
    margin-left: 3rem;
    margin-right: 1rem;
    border: 0.1rem ${({ theme }) => theme.colors.unselected} solid;
    background-color: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.unselected};
    &:hover {
      color: ${({ theme }) => theme.colors.deepDark};
    }
  `,
  /**내비게이션 바 끝 */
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
  CategoryBtn: styled.button`
    width: 13rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: ${({ $isSelected }) => ($isSelected ? 600 : 400)};
    //border: 0.1rem black solid;
    position: relative;
    color: ${({ $isSelected, theme }) => ($isSelected ? "black" : theme.colors.unselected)};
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
  SecondStep_LeftSection: styled.div`
    //background-color: white;
    width: 60rem;
    height: 74rem;
    margin-right: 2rem;
    position: relative;
    border-radius: 1rem;

    overflow: hidden;
  `,
};
