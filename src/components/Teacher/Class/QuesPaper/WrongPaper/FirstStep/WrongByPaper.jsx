import React, { useEffect } from "react";
import styled from "styled-components";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

const WrongByPaper = ({
  studentName,
  setSelectedConceptList,
  setSelectedQuestionList,
  setSelectedPaperNumber,
  papersToRender,
  setPapersToRender,
  selectedPaperIds,
  setSelectedPaperIds,
  selectedWrongQuestions,
  setSelectedWrongQuestions,
}) => {
  const selectPaper = (id) => {
    let tempPapers = [...papersToRender];
    tempPapers.forEach((paper) => {
      if (paper.id === id) {
        if (paper.selected) {
          setSelectedWrongQuestions(selectedWrongQuestions.filter((prev) => prev.paperId !== id));
        } else {
          setSelectedWrongQuestions([
            ...selectedWrongQuestions,
            { paperId: id, questions: paper.answerResponseDtos.filter((ques) => ques.rightAnswer === false) },
          ]);
        }
        paper.selected = !paper.selected;
      }
    });
    setPapersToRender(tempPapers);

    let tempArr = [...selectedPaperIds];
    const index = tempArr.indexOf(id);

    if (index === -1) tempArr.push(id);
    else tempArr.splice(index, 1);

    setSelectedPaperIds(tempArr);
  };
  useEffect(() => {
    setSelectedPaperNumber(selectedPaperIds.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPaperIds]);
  useEffect(() => {
    const uniqueSortedConceptList = [
      ...new Set(selectedWrongQuestions.flatMap((paper) => paper.questions.map((ques) => ques.chapterId))),
    ].sort((a, b) => a - b);
    setSelectedConceptList(uniqueSortedConceptList);

    const uniqueSortedQuestionList = Array.from(
      new Map(selectedWrongQuestions.flatMap((paper) => paper.questions).map((obj) => [obj.questionId, obj])).values()
    );
    setSelectedQuestionList(uniqueSortedQuestionList.map((ques) => ({ ...ques, id: ques.questionId })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedWrongQuestions]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = String(date.getFullYear()).slice(-2); // 마지막 두 자리
    const month = String(date.getMonth() + 1).padStart(2, "0"); // 두 자리 월
    const day = String(date.getDate()).padStart(2, "0"); // 두 자리 일
    return `${year}.${month}.${day}`;
  };
  const cutLongText = (text, cutLength) => {
    if (text.length > cutLength) return text.slice(0, cutLength) + "...";
    else return text;
  };
  const attributes = ["선택", "출제일", "학습지명", "문항수", "점수"];
  const widths = [8, 9, 48, 7, 7];

  return (
    <React.Fragment>
      <PAPERLIST.ListHeader>
        {attributes.map((att, index) => (
          <PAPERLIST.AttributeBox key={index} $width={widths[index]} $isTitle={att === "학습지명"}>
            {att}
          </PAPERLIST.AttributeBox>
        ))}
      </PAPERLIST.ListHeader>
      <PAPERLIST.InfoLine>{studentName} 학생에게 출제된 학습지 중 채점된 학습지만 노출됩니다.</PAPERLIST.InfoLine>
      <PAPERLIST.ListContainer>
        {papersToRender.map((paper, index) => (
          <PAPERLIST.QuestionPaperLine key={index} onClick={() => selectPaper(paper.id)}>
            <PAPERLIST.CellBox $width={widths[0]} style={{ cursor: `pointer` }}>
              <PAPERLIST.CheckBox $isChecked={paper.selected}>
                <FontAwesomeIcon icon={faCheck} />
              </PAPERLIST.CheckBox>
            </PAPERLIST.CellBox>
            <PAPERLIST.CellBox $width={widths[1]}>{formatDate(paper.createdAt)}</PAPERLIST.CellBox>
            <PAPERLIST.CellBox $width={widths[2]} $isTitle={true}>
              <PAPERLIST.PaperTitleLine>{cutLongText(paper.title, 23)}</PAPERLIST.PaperTitleLine>
            </PAPERLIST.CellBox>
            <PAPERLIST.CellBox $width={widths[3]}>{paper.questionNum}</PAPERLIST.CellBox>
            <PAPERLIST.CellBox $width={widths[4]}>
              {paper.assignStatus === "GRADED" ? Math.round((paper.score / paper.questionNum) * 100) : "-"}
            </PAPERLIST.CellBox>
          </PAPERLIST.QuestionPaperLine>
        ))}
      </PAPERLIST.ListContainer>
    </React.Fragment>
  );
};

export default WrongByPaper;

const PAPERLIST = {
  Wrapper: styled.div`
    width: 113.5rem;
    height: 80rem;
    border-radius: 1rem;
    background-color: white;
    display: flex;
    flex-direction: column;
    padding-top: 1.5rem;
    overflow: hidden;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
  `,
  ListHeader: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 4rem;
    border-bottom: 0.04rem solid ${({ theme }) => theme.colors.gray20};
  `,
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
  AttributeBox: styled.div`
    width: ${({ $width }) => `${$width}rem`};
    text-align: ${({ $isTitle }) => ($isTitle ? `left` : `center`)};
    padding-left: ${({ $isTitle }) => ($isTitle ? `3rem` : `0rem`)};
    color: ${({ theme }) => theme.colors.gray40};
    font-size: 1.4rem;
    font-weight: 600;
  `,
  ListContainer: styled.div`
    height: 61rem;
    overflow-y: hidden;
    &:hover {
      overflow-y: overlay;
    }
    &::-webkit-scrollbar {
      width: 0.75rem;
    }
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected};
      border-radius: 1rem;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor};
      cursor: grab;
    }
    &::-webkit-scrollbar-track {
      background: transparent; /* 트랙을 투명하게 설정 */
    }
  `,
  QuestionPaperLine: styled.article`
    height: 6rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    border-bottom: 0.005rem solid ${({ theme }) => theme.colors.gray10};
  `,
  CellBox: styled.div`
    width: ${({ $width }) => `${$width}rem`};
    height: 5rem;
    padding-left: ${({ $isTitle }) => ($isTitle ? `3rem` : `0rem`)};
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: ${({ $isTitle }) => ($isTitle ? `flex-start` : "center")};
    font-size: 1.5rem;
    font-weight: 600;
    color: ${({ $isTitle, theme }) => ($isTitle ? theme.colors.gray80 : theme.colors.gray60)};
  `,
  CheckBox: styled.div`
    height: 2.2rem;
    width: 2.2rem;
    border-radius: 0.5rem;
    margin-left: 0.3rem;
    margin-right: 0.3rem;
    border: 0.2rem ${({ $isChecked, theme }) => ($isChecked ? theme.colors.mainColor : theme.colors.unselected)} solid;
    color: white;
    background-color: ${({ $isChecked, theme }) => ($isChecked ? theme.colors.mainColor : "white")};
    font-size: 2rem;
    text-align: center;
    cursor: pointer;
    overflow: hidden;
    &:hover {
      border: 0.2rem ${({ theme }) => theme.colors.mainColor} solid;
    }
  `,
  PaperTitleLine: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 1.5rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray80};
  `,
};
