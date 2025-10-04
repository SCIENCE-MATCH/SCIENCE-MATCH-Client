import React from "react";

import Normal from "./Normal/Normal";
import TextBook from "./TextBook/TextBook";
import Mock from "./Mock/Mock";

const FirstStep = ({
  activeMenu,
  setActiveMenu,
  setSchool,
  setSemester,
  setGrade,
  simpleChapter,
  setSimpleChapters,
  setSelectedChapters,
  selectedBook,
  setSelectedBook,
  localBookChapters,
  setLocalBookChapters,
  selectedQuestions,
  setSelectedQuestions,
  setPaperGrade,
  mockList,
  setMockList,
  mockChapters,
  setMockChapters,
  setSelectedConceptIds,
  getConcepts,
  conceptData,
  setSelectedConcepts,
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
  handleGetQuestionOfMock,
  setIsOnlyConcept,
}) => {
  const onOnlyConceptClick = async () => {
    setSelectedConceptIds([]);
    const selectedConcepts = [];
    const groupedConcepts = [];

    const traverseChapters = (chapters) => {
      const result = [];

      chapters.forEach((chapter) => {
        if (chapter.children.length > 0) {
          const selectedChildren = traverseChapters(chapter.children);

          if (selectedChildren.length > 0) {
            groupedConcepts.push({
              ...chapter,
              expansion: false,
              children: selectedChildren,
            });
          }
        } else if (chapter.selected) {
          result.push({ ...chapter, expansion: false, selected: false });
          selectedConcepts.push({ ...chapter, expansion: false, selected: false });
        }
      });
      return result;
    };
    traverseChapters(simpleChapter);
    const selectedConceptIds = selectedConcepts.map((concept) => concept.id);

    await getConcepts(selectedConceptIds);
  };

  React.useEffect(() => {
    setSelectedConcepts(conceptData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conceptData]);

  const handleRenderContent = () => {
    switch (activeMenu) {
      case "normal":
        return (
          <Normal
            setActiveMenu={setActiveMenu}
            setSchool={setSchool}
            setSemester={setSemester}
            setGrade={setGrade}
            simpleChapter={simpleChapter}
            setSimpleChapters={setSimpleChapters}
            selectedChapters={selectedChapters}
            setSelectedChapters={setSelectedChapters}
            quesNum={quesNum}
            setQuesNum={setQuesNum}
            quesTypes={quesTypes}
            setQuesTypes={setQuesTypes}
            mockIncluded={mockIncluded}
            setMockIncluded={setMockIncluded}
            paperDifficulty={paperDifficulty}
            setPaperDifficulty={setPaperDifficulty}
            setCreateStep={setCreateStep}
            preventNext={preventNext}
            handleGetQuestionByChapter={handleGetQuestionByChapter}
            setIsOnlyConcept={setIsOnlyConcept}
            onOnlyConceptClick={onOnlyConceptClick}
          />
        );
      case "textbook":
        return (
          <TextBook
            setActiveMenu={setActiveMenu}
            selectedBook={selectedBook}
            setSelectedBook={setSelectedBook}
            localBookChapters={localBookChapters}
            setLocalBookChapters={setLocalBookChapters}
            selectedQuestions={selectedQuestions}
            setSelectedQuestions={setSelectedQuestions}
            setSelectedChapters={setSelectedChapters}
            setPaperGrade={setPaperGrade}
            selectedChapters={selectedChapters}
            setCreateStep={setCreateStep}
            preventNext={preventNext}
            setSimpleChapters={setSimpleChapters}
          />
        );
      case "mock":
        return (
          <Mock
            setActiveMenu={setActiveMenu}
            mockList={mockList}
            setMockList={setMockList}
            mockChapters={mockChapters}
            setMockChapters={setMockChapters}
            selectedChapters={selectedChapters}
            setSelectedChapters={setSelectedChapters}
            selectedQuestions={selectedQuestions}
            setCreateStep={setCreateStep}
            preventNext={preventNext}
            setSimpleChapters={setSimpleChapters}
            handleGetQuestionOfMock={handleGetQuestionOfMock}
            setPaperGrade={setPaperGrade}
          />
        );
      default:
        return <React.Fragment>다시 실행해주세요</React.Fragment>;
    }
  };
  return <React.Fragment>{handleRenderContent()}</React.Fragment>;
};

export default FirstStep;
