import { useState } from "react";
import styled from "styled-components";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import usePostGetQuestions from "../../../../../libs/apis/Teacher/Question/postGetQuestions";
import useGetLogo from "../../../../../libs/apis/Teacher/MyPage/useGetLogo";
import usePostCreateQuestionPaper from "../../../../../libs/apis/Teacher/QuestionPaper/postCreateQuestionPaper";
import usePostPresentPaper from "../../../../../libs/apis/Teacher/QuestionPaper/postPresentPaper";
import usePostGetQuestionsPerChapter from "../../../../../libs/apis/Teacher/QuestionPaper/postGetQuestionsByChapters";

import generatePaper from "../../../PrepareClass/QuestionPaper/CreateQuestionPaper/ThirdStep/GeneratePaper";
import TemplateModal from "./TemplateModal";
import FirstStepOfWrong from "./FirstStep/FirstStepOfWrong";
import SecondStepOfWrong from "./SecondStep/SecondStepOfWrong";
import ThirdStepOfWrong from "./ThirdStep/ThirdStepOfWrong";

const MakeWrongPaper = ({ closeModal, papers, studentInfo, scoringPaperId = null, wrongQuestions = [] }) => {
  const { logoUrl, teacherName } = useGetLogo();
  const { getQuestions } = usePostGetQuestions(); //챕터로 문제 조회
  const { getQuestionsPerChapter } = usePostGetQuestionsPerChapter(); //챕터별 일정 문제수 가져오기
  const { postPresentPaper } = usePostPresentPaper(); //출제하기
  const { postCreateQuestionPaper } = usePostCreateQuestionPaper(); //오답 학습지 생성하기
  console.log(wrongQuestions);
  //Step 1
  const [byDate, setByDate] = useState(scoringPaperId === null);
  const configMethods = ["byConcept", "byNumber", "justQuestions"];
  const [configMethod, setConfigMethod] = useState("byConcept");
  const [quesTypes, setQuesTypes] = useState(["MULTIPLE", "SUBJECTIVE", "DESCRIPTIVE"]);

  const [selectedPaperNumber, setSelectedPaperNumber] = useState(wrongQuestions.length > 0 ? 1 : 0);

  const [selectedConceptList, setSelectedConceptList] = useState(
    [...new Set(wrongQuestions.map((ques) => ques.chapterId))].sort((a, b) => a - b)
  );
  const [selectedQuestionList, setSelectedQuestionList] = useState([...wrongQuestions]);

  console.log("selectedQuestionList", selectedQuestionList);
  const [presentImmediately, setPresentImmediately] = useState(true);

  //WrongByPaper에서 사용되는 state
  const [papersToRender, setPapersToRender] = useState(
    [...papers]
      .filter((paper) => paper.assignStatus === "GRADED")
      .map((paper) => ({ ...paper, selected: paper.id === scoringPaperId }))
  );
  const [selectedPaperIds, setSelectedPaperIds] = useState(scoringPaperId === null ? [] : [scoringPaperId]);
  const [selectedWrongQuestions, setSelectedWrongQuestions] = useState(
    scoringPaperId === null ? [] : [{ paperId: scoringPaperId, questions: [...wrongQuestions] }]
  );

  const today = new Date();
  const lastWeek = today;
  lastWeek.setDate(today.getDate() - 14);
  const [selectedRange, setSelectedRange] = useState({ from: lastWeek, to: new Date() });

  const [makerName, setMakerName] = useState(teacherName);
  const [createStep, setCreateStep] = useState(1);
  const handleNextStep = () => setCreateStep((prev) => prev < 3 && prev + 1);

  const [changingTaplate, setChangingTemplate] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#00E000"); //기본 색상
  const [template, setTemplate] = useState(1);
  const openTemplateModal = () => setChangingTemplate(true);
  const closeTemplateModal = () => setChangingTemplate(false);

  const [sortOption, setSortOption] = useState("default");

  const createWrongPaperInstantly = async (quesPerConcept = 0, totalQuesNum = 0) => {
    let minChapterId = { id: 0, description: "" };
    let maxChapterId = { id: 0, description: "" };
    let today = new Date();
    let formattedDate = `${("0" + today.getHours()).slice(-2)}:${("0" + today.getMinutes()).slice(-2)}`;

    const title = `${studentInfo?.name || ""} 오답 ${formattedDate}`;
    let paperGrade = studentInfo.grade;
    const numToEng = ["FIRST", "SECOND", "THIRD", "FOURTH", "FIFTH", "SIXTH"];
    const sem = `${numToEng[studentInfo.grade.slice(-1)]}1`;

    let questionList = [];
    let categorys = [];
    let pdfBlob = new Blob();

    switch (configMethod) {
      case configMethods[0]: //byConcept
        minChapterId = { id: selectedConceptList[0], description: "" };
        maxChapterId = { id: selectedConceptList[selectedConceptList.length - 1], description: "" };

        questionList = await getQuestionsPerChapter(
          selectedConceptList.map((chapter) => ({
            id: chapter,
          })),
          quesPerConcept,
          quesTypes,
          false
        );
        questionList.forEach((ques) => {
          if (!categorys.includes(ques.category)) {
            categorys.push(ques.category);
          }
        });

        break;
      case configMethods[1]: //byNumber
        minChapterId = { id: selectedConceptList[0], description: "" };
        maxChapterId = { id: selectedConceptList[selectedConceptList.length - 1], description: "" };

        questionList = await getQuestions(
          selectedConceptList.map((chapter) => ({
            id: chapter,
          })),
          totalQuesNum,
          "중",
          quesTypes,
          false
        );
        questionList.forEach((ques) => {
          if (!categorys.includes(ques.category)) {
            categorys.push(ques.category);
          }
        });

        break;
      case configMethods[2]: //justQuestions
        if (selectedQuestionList.length > 0) {
          const tempQues = [...selectedQuestionList];
          tempQues.sort((a, b) => a.chapterId - b.chapterId);
          minChapterId = { id: tempQues[0].chapterId, description: tempQues[0].chapterDescription };
          maxChapterId = {
            id: tempQues[tempQues.length - 1].chapterId,
            description: tempQues[tempQues.length - 1].chapterDescription,
          };
        }
        questionList = selectedQuestionList.map((ques) => ({ ...ques, imageURL: ques.questionImg ?? "" }));

        selectedQuestionList.forEach((ques) => {
          if (!categorys.includes(ques.category)) {
            categorys.push(ques.category);
          }
        });

        break;
      default:
        return;
    }

    if (questionList.length > 0) {
      pdfBlob = await generatePaper(
        questionList,
        [],
        minChapterId,
        maxChapterId,
        title,
        teacherName ?? "아무개",
        paperGrade,
        false,
        logoUrl,
        false,
        selectedColor,
        true,
        true,
        true,
        template
      );
      //오답 학습지 생성 및 Id 받기
      const newPaperId = await postCreateQuestionPaper(
        paperGrade.slice(0, 1), //school
        sem, //semester
        "SCIENCE", //subject
        "중", //level
        title,
        teacherName ?? "아무개", //makerName
        "WRONG_ANSWER", //questionTag
        questionList,
        pdfBlob,
        minChapterId,
        maxChapterId
      );
      //출제 하는 함수
      if (presentImmediately) {
        const selectedStudIds = [studentInfo.id];
        await postPresentPaper(selectedStudIds, [{ id: newPaperId }]);
      }
    } else {
      alert("문제를 불러올 수 없습니다.");
    }
    console.log(questionList);
    closeModal(true);
  };
  const createPaperSequence = () => {
    switch (createStep) {
      case 1:
        return "오답 학습지 제작";
      case 2:
        return "학습지 상세 편집";
      case 3:
        return "학습지 설정";
      default:
        return "오답 학습지 제작";
    }
  };
  return (
    <WP.ModalOverlay>
      {changingTaplate && (
        <TemplateModal
          closeModal={closeTemplateModal}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          templateNum={template}
          setTemplateNum={setTemplate}
        />
      )}
      <WP.Modal>
        <WP.NavigationBar>
          <WP.StepBox>STEP {createStep}</WP.StepBox>
          <WP.StepDescipt>{createPaperSequence()}</WP.StepDescipt>
          <WP.StepSpotBox>
            <WP.StepSpot $isOnStep={createStep === 1}>① 범위 선택</WP.StepSpot>
            <WP.StepSpot $isOnStep={createStep === 2}>② 상세 편집</WP.StepSpot>
            <WP.StepSpot $isOnStep={createStep === 3}>③ 구성 설정</WP.StepSpot>
          </WP.StepSpotBox>
          <WP.Closebutton onClick={() => closeModal(false)}>
            <FontAwesomeIcon icon={faXmark} /> 닫기
          </WP.Closebutton>
        </WP.NavigationBar>
        {createStep === 1 ? (
          <FirstStepOfWrong
            byDate={byDate}
            setByDate={setByDate}
            papers={papers}
            setSelectedConceptList={setSelectedConceptList}
            selectedQuestionList={selectedQuestionList}
            setSelectedQuestionList={setSelectedQuestionList}
            selectedRange={selectedRange}
            setSelectedRange={setSelectedRange}
            studentInfo={studentInfo}
            setSelectedPaperNumber={setSelectedPaperNumber}
            configMethod={configMethod}
            setConfigMethod={setConfigMethod}
            selectedConceptList={selectedConceptList}
            openTemplateModal={openTemplateModal}
            createWrongPaperInstantly={createWrongPaperInstantly}
            handleNextStep={handleNextStep}
            selectedPaperNumber={selectedPaperNumber}
            quesTypes={quesTypes}
            setQuesTypes={setQuesTypes}
            presentImmediately={presentImmediately}
            setPresentImmediately={setPresentImmediately}
            template={template}
            papersToRender={papersToRender}
            setPapersToRender={setPapersToRender}
            selectedPaperIds={selectedPaperIds}
            setSelectedPaperIds={setSelectedPaperIds}
            selectedWrongQuestions={selectedWrongQuestions}
            setSelectedWrongQuestions={setSelectedWrongQuestions}
          />
        ) : createStep === 2 ? (
          <SecondStepOfWrong
            selectedQuestions={selectedQuestionList}
            setSelectedQuestions={setSelectedQuestionList}
            setCreateStep={setCreateStep}
            sortOption={sortOption}
            setSortOption={setSortOption}
            selectedChapters={selectedConceptList.map((item) => ({ id: item }))}
            quesTypes={quesTypes}
          />
        ) : createStep === 3 ? (
          <ThirdStepOfWrong
            closeModal={closeModal}
            selectedQuestions={selectedQuestionList}
            selectedConcepts={selectedConceptList}
            makerName={makerName}
            setMakerName={setMakerName}
            setCreateStep={setCreateStep}
            sortOption={sortOption}
            studentInfo={studentInfo}
          />
        ) : null}
      </WP.Modal>
    </WP.ModalOverlay>
  );
};

export default MakeWrongPaper;
const modalWidth = 135;
const WP = {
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
  CriteriaSection: styled.div`
    height: 5rem;
    margin-right: 2rem;
    overflow: hidden;
  `,
  CriteriaBtn: styled.button`
    width: 17rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: ${({ $isSelected }) => ($isSelected ? 600 : 400)};
    position: relative;
    color: ${({ $isSelected, theme }) => ($isSelected ? "black" : theme.colors.unselected)};
    border-bottom: ${({ $isSelected }) => ($isSelected ? "black 0.4rem solid" : "none")};
    margin-right: 2rem;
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
  FirstWrapper: styled.div`
    background-color: white;
    overflow-y: auto;
    width: 133rem;
    height: 75rem;
    margin: 0.5rem 1rem;
    border-radius: 0.5rem;
    border: 0.01rem solid ${({ theme }) => theme.colors.gray20};
    display: flex;
    flex-direction: row;
    overflow: hidden;
  `,
  FirstLeft: styled.section`
    width: 80rem;
    height: 75rem;
    border-right: 0.1rem solid ${({ theme }) => theme.colors.gray20};
  `,
  FirstRight: styled.section`
    width: 52.8rem;
    height: 75rem;
    border-left: 0 1rem solid ${({ theme }) => theme.colors.gray20};
    background-color: white;
  `,
};
