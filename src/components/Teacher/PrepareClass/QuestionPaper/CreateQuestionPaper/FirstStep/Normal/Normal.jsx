import CategorySelector from "../CategorySelector";
import styled from "styled-components";
import NormalConfig from "./NormalConfig";
import ChapterSelector from "./ChapterSelector";
const Normal = ({
  setActiveMenu,
  setSchool,
  setSemester,
  setGrade,
  simpleChapter,
  setSimpleChapters,
  setSelectedChapters,
  quesNum,
  setQuesNum,
  quesTypes,
  setQuesTypes,
  mockIncluded,
  setMockIncluded,
  paperDifficulty,
  setPaperDifficulty,
  selectedChapters,
  setCreateStep,
  preventNext,
  handleGetQuestionByChapter,
  setIsOnlyConcept,
  onOnlyConceptClick,
}) => {
  return (
    <MODAL.Container>
      <MODAL.CategorySection>
        <CategorySelector activeMenu="normal" setActiveMenu={setActiveMenu} />
        <ChapterSelector
          setSchool={setSchool}
          setSemester={setSemester}
          setGrade={setGrade}
          simpleChapter={simpleChapter}
          setSimpleChapters={setSimpleChapters}
          setSelectedChapters={setSelectedChapters}
        />
      </MODAL.CategorySection>
      <NormalConfig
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
        getQuestions={handleGetQuestionByChapter}
        setIsOnlyConcept={setIsOnlyConcept}
        onOnlyConceptClick={onOnlyConceptClick}
      />
    </MODAL.Container>
  );
};

export default Normal;
const MODAL = {
  Container: styled.div`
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
};
