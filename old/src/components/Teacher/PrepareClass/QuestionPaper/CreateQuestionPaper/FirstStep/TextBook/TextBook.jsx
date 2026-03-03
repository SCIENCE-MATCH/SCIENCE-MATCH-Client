import CategorySelector from "../CategorySelector";
import styled from "styled-components";
import SelectBook from "./SelectBook";
import TextBookConfig from "./TextBookConfig";

const TextBook = ({
  setActiveMenu,
  selectedBook,
  setSelectedBook,
  localBookChapters,
  setLocalBookChapters,
  selectedQuestions,
  setSelectedQuestions,
  setSelectedChapters,
  setPaperGrade,
  selectedChapters,
  setCreateStep,
  preventNext,
  setSimpleChapters,
}) => {
  return (
    <MODAL.Container>
      <MODAL.CategorySection>
        <CategorySelector activeMenu="textbook" setActiveMenu={setActiveMenu} />
        <SelectBook
          selectedBook={selectedBook}
          setSelectedBook={setSelectedBook}
          localBookChapters={localBookChapters}
          setLocalBookChapters={setLocalBookChapters}
          selectedQuestions={selectedQuestions}
          setSelectedQuestions={setSelectedQuestions}
          setSelectedChapters={setSelectedChapters}
          setPaperGrade={setPaperGrade}
        />
      </MODAL.CategorySection>
      <TextBookConfig
        selectedQuestions={selectedQuestions}
        selectedChapters={selectedChapters}
        setCreateStep={setCreateStep}
        preventNext={preventNext}
        setSimpleChapters={setSimpleChapters}
      />
    </MODAL.Container>
  );
};
export default TextBook;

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
