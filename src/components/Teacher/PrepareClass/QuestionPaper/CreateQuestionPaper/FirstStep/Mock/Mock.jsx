import styled from "styled-components";
import CategorySelector from "../CategorySelector";
import DetailOfMock from "./DetailOfMock";
import SelectMock from "./SelectMock";
import { useState } from "react";

const Mock = ({
  setActiveMenu,
  mockList,
  setMockList,
  mockChapters,
  setMockChapters,
  selectedChapters,
  setSelectedChapters,
  setCreateStep,
  preventNext,
  setSimpleChapters,
  handleGetQuestionOfMock,
  setPaperGrade,
}) => {
  const [addByChap, setAddByChap] = useState(false);
  return (
    <MODAL.Container>
      <MODAL.CategorySection>
        <CategorySelector activeMenu="mock" setActiveMenu={setActiveMenu} />
        <SelectMock
          mockList={mockList}
          setMockList={setMockList}
          mockChapters={mockChapters}
          setMockChapters={setMockChapters}
          setSelectedChapters={setSelectedChapters}
          addByChap={addByChap}
          setAddByChap={setAddByChap}
          setPaperGrade={setPaperGrade}
        />
      </MODAL.CategorySection>
      <DetailOfMock
        addByChap={addByChap}
        setCreateStep={setCreateStep}
        preventNext={preventNext}
        setSimpleChapters={setSimpleChapters}
        mockList={mockList}
        selectedChapters={selectedChapters}
        mockChapters={mockChapters}
        handleGetQuestionOfMock={handleGetQuestionOfMock}
      />
    </MODAL.Container>
  );
};
export default Mock;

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
