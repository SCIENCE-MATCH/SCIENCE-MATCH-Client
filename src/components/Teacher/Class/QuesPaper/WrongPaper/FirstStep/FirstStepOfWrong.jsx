import styled from "styled-components";
import WrongByDate from "./WrongByDate";
import WrongByPaper from "./WrongByPaper";
import WrongConfig from "./WrongConfig";

const FirstStepOfWrong = ({
  byDate, // boolean: 날짜별 보기 여부
  setByDate,

  papers, // array: 오답지 목록

  setSelectedConceptList, // function: 선택된 개념 리스트 설정

  selectedQuestionList, // array: 선택된 문항 리스트
  setSelectedQuestionList, // function: 선택된 문항 리스트 설정

  selectedRange, // object: 선택된 날짜 범위
  setSelectedRange, // function: 날짜 범위 설정

  studentInfo, // object: 학생 정보 (예: { name: "홍길동" })

  setSelectedPaperNumber, // function: 선택된 오답지 번호 설정

  configMethod, // string or enum: 설정 방식
  setConfigMethod, // function: 설정 방식 설정

  selectedConceptList, // array: 선택된 개념 리스트

  openTemplateModal, // function: 템플릿 모달 열기
  createWrongPaperInstantly, // function: 즉시 오답지 생성
  handleNextStep, // function: 다음 단계로 진행

  selectedPaperNumber, // number: 선택된 오답지 번호

  quesTypes, // array: 문항 유형 리스트 (예: ['객관식', '주관식'])
  setQuesTypes, // function: 문항 유형 설정

  presentImmediately, // boolean: 생성 즉시 출력 여부
  setPresentImmediately, // function: 출력 여부 설정

  template, // int: 선택된 템플릿 정보

  papersToRender,
  setPapersToRender,
  selectedPaperIds,
  setSelectedPaperIds,
  selectedWrongQuestions,
  setSelectedWrongQuestions,
}) => {
  return (
    <WP.ModalComponent>
      <WP.LeftSection>
        <WP.CriteriaSection>
          <WP.CriteriaBtn onClick={() => setByDate(true)} $isSelected={byDate}>
            기간별 오답
          </WP.CriteriaBtn>
          <WP.CriteriaBtn onClick={() => setByDate(false)} $isSelected={!byDate}>
            학습지별 오답
          </WP.CriteriaBtn>
        </WP.CriteriaSection>
        {byDate ? (
          <WrongByDate
            papers={papers}
            setSelectedConceptList={setSelectedConceptList}
            setSelectedQuestionList={setSelectedQuestionList}
            selectedRange={selectedRange}
            setSelectedRange={setSelectedRange}
          />
        ) : (
          <WrongByPaper
            studentName={studentInfo.name}
            setSelectedConceptList={setSelectedConceptList}
            setSelectedQuestionList={setSelectedQuestionList}
            setSelectedPaperNumber={setSelectedPaperNumber}
            papersToRender={papersToRender}
            setPapersToRender={setPapersToRender}
            selectedPaperIds={selectedPaperIds}
            setSelectedPaperIds={setSelectedPaperIds}
            selectedWrongQuestions={selectedWrongQuestions}
            setSelectedWrongQuestions={setSelectedWrongQuestions}
          />
        )}
      </WP.LeftSection>
      <WP.RightSection>
        <WrongConfig
          byDate={byDate}
          configMethod={configMethod}
          setConfigMethod={setConfigMethod}
          selectedQuestionList={selectedQuestionList}
          selectedConceptList={selectedConceptList}
          selectedRange={selectedRange}
          chooseTemplate={openTemplateModal}
          createInstantly={createWrongPaperInstantly}
          createAfterEdit={handleNextStep}
          selectedPaperNumber={selectedPaperNumber}
          quesTypes={quesTypes}
          setQuesTypes={setQuesTypes}
          presentImmediately={presentImmediately}
          setPresentImmediately={setPresentImmediately}
          template={template}
        />
      </WP.RightSection>
    </WP.ModalComponent>
  );
};

export default FirstStepOfWrong;

const WP = {
  InfoLine: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 4rem;
    border-bottom: 0.04rem solid ${({ theme }) => theme.colors.gray20};
    padding-left: 2.5rem;
    font-size: 1.4rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray50};
  `,
  ModalComponent: styled.div`
    background-color: white;
    overflow-y: auto;
    width: 133rem;
    height: 75rem;
    margin: 0.5rem 1rem;
    border-radius: 0.5rem;
    border: 0.01rem solid ${({ theme }) => theme.colors.gray20};
    display: flex;
    flex-dirction: column;
    overflow: hidden;
  `,
  CalendarWrapper: styled.div`
    width: 133rem;
    height: 75rem;
    display: flex;
    flex-direction: row;
    overflow: hidden;
  `,
  LeftSection: styled.section`
    width: 80rem;
    height: 75rem;
    border-right: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    overflow: hidden;
  `,
  CriteriaSection: styled.div`
    height: 5rem;
    overflow: hidden;
    padding-left: 1.5rem;
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.gray20};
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
  RightSection: styled.section`
    width: 52.8rem;
    height: 75rem;
    border-left: 0 1rem solid ${({ theme }) => theme.colors.gray20};
    background-color: white;
    overflow: hidden;
  `,
};
