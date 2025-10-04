import React, { useEffect, useRef, useState } from "react";
import styled, { css } from "styled-components";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const ByOrder = ({ mockList, setMockList }) => {
  const [currentMockIndex, setCurrentMockIndex] = useState(null);
  const subjectToKr = { SCIENCE: "고", PHYSICS: "물", BIOLOGY: "생", CHEMISTRY: "화", EARTH_SCIENCE: "지" };

  const twentyFalseArr = Array(20).fill(false); // false로 20개 채운 배열
  const twentyTrueArr = Array(20).fill(true); // true로 20개 채운 배열

  const [numList, setNumList] = useState([...twentyFalseArr]);

  const scrollContainerRef = useRef(null);
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;

    if (scrollContainer) {
      const onWheel = (event) => {
        event.preventDefault();
        scrollContainer.scrollLeft += event.deltaY;
      };

      scrollContainer.addEventListener("wheel", onWheel);

      return () => {
        scrollContainer.removeEventListener("wheel", onWheel);
      };
    }
  }, []);

  const onSelectAll = () => {
    if (mockList.length > 0) {
      const prevSelectedAll = !numList.some((v) => !v);
      const tempMockList = mockList.map((mock) => {
        return {
          ...mock,
          selected: !prevSelectedAll,
          mockQuestions: mock.mockQuestions.map(() => !prevSelectedAll),
        };
      });
      setNumList(prevSelectedAll ? twentyFalseArr : twentyTrueArr);
      setMockList(tempMockList);
    }
  };
  const onBatchSelect = (num) => {
    if (mockList.length > 0) {
      const prevSelected = numList[num];
      const tempMockList = mockList.map((mock) => {
        return {
          ...mock,
          mockQuestions: mock.mockQuestions.map((ques, index) => (index === num ? !prevSelected : ques)),
        };
      });
      for (let i = 0; i < tempMockList.length; i++)
        tempMockList[i].selected = tempMockList[i].mockQuestions.some((ques) => ques);

      const tempNumList = [...numList];
      tempNumList[num] = !prevSelected;
      setNumList(tempNumList);
      setMockList(tempMockList);
    }
  };
  const onCheckBoxClick = (mock) => {
    const tempMockList = mockList.map((m) => {
      if (m === mock) {
        return { ...m, selected: !m.selected, mockQuestions: m.mockQuestions.map(() => !m.selected) };
      }
      return m;
    });
    setMockList(tempMockList);
  };
  const onMockClick = (mock, index) => {
    setCurrentMockIndex(index);
  };
  const onQuesClick = (index) => {
    const tempMockList = [...mockList];
    tempMockList[currentMockIndex].mockQuestions[index] = !tempMockList[currentMockIndex].mockQuestions[index];
    tempMockList[currentMockIndex].selected = tempMockList[currentMockIndex].mockQuestions.some((ques) => ques);

    setMockList(tempMockList);
  };

  useEffect(() => {
    const newNumList = numList.map((opt, index) => {
      if (mockList.length === 0) return false;
      if (mockList.some((mock) => mock.mockQuestions[index] === false)) return false;
      else return true;
    });
    setNumList(newNumList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mockList]);

  const renderedHeaders = new Set();

  return (
    <SM.SelectWrapper>
      <MOCKDETAIL.NumberLine>
        <MOCKDETAIL.NumberLabel onClick={onSelectAll}>일괄 선택</MOCKDETAIL.NumberLabel>
        <MOCKDETAIL.RowScrollBar ref={scrollContainerRef}>
          <MOCKDETAIL.NumberBtnContainer>
            {numList.map((opt, index) => (
              <MOCKDETAIL.NumberBtn key={`Num_${index}`} $isChecked={opt} onClick={() => onBatchSelect(index)}>
                {index + 1}
              </MOCKDETAIL.NumberBtn>
            ))}
          </MOCKDETAIL.NumberBtnContainer>
        </MOCKDETAIL.RowScrollBar>
      </MOCKDETAIL.NumberLine>
      <MOCKDETAIL.Wrapper>
        <MOCKDETAIL.MockAndQuestion>
          <CHAPTERSCOPE.MockListSection>
            {mockList.length === 0 ? (
              <CHAPTERSCOPE.ChapterLine style={{ marginTop: "1rem" }}>
                <CHAPTERSCOPE.DescriptionBox
                  style={{
                    color: "black",
                    marginLeft: "2rem",
                    fontSize: "1.8rem",
                    height: "8rem",
                    lineHeight: "2.2rem",
                  }}
                >
                  불러올 모의고사가 없습니다.
                  <br />
                  범위를 다시 설정해주세요.
                </CHAPTERSCOPE.DescriptionBox>
              </CHAPTERSCOPE.ChapterLine>
            ) : (
              mockList.map((mock, index) => {
                const headerText = `${subjectToKr[mock.subject]}${mock.subjectNum} | ${mock.year}년 ${mock.month}월`;
                const showHeader = !renderedHeaders.has(headerText);

                if (showHeader) renderedHeaders.add(headerText);

                return (
                  <React.Fragment key={`month_${index}`}>
                    {showHeader && (
                      <CHAPTERSCOPE.ChapterLine $level={0} $isExpanded={true}>
                        <CHAPTERSCOPE.DescriptionBox>{headerText}</CHAPTERSCOPE.DescriptionBox>
                      </CHAPTERSCOPE.ChapterLine>
                    )}
                    <CHAPTERSCOPE.ChapterLine
                      key={`mock${index}`}
                      $level={1}
                      $isShowing={currentMockIndex === index}
                      onClick={() => onMockClick(mock, index)}
                    >
                      <CHAPTERSCOPE.CheckBox
                        key={`mockList_${index}`}
                        onClick={() => onCheckBoxClick(mock)}
                        $isChecked={mock.selected}
                      >
                        {mock.selected ? <FontAwesomeIcon icon={faCheck} /> : ""}
                      </CHAPTERSCOPE.CheckBox>
                      <CHAPTERSCOPE.DescriptionBox>{mock.publisher}</CHAPTERSCOPE.DescriptionBox>
                    </CHAPTERSCOPE.ChapterLine>
                  </React.Fragment>
                );
              })
            )}
          </CHAPTERSCOPE.MockListSection>
          <CHAPTERSCOPE.QuestionListSection>
            <CHAPTERSCOPE.QuesSectionTitle>문제 선택</CHAPTERSCOPE.QuesSectionTitle>
            {currentMockIndex !== null ? (
              <CHAPTERSCOPE.QuestionList>
                {mockList[currentMockIndex].mockQuestions.map((opt, index) => (
                  <CHAPTERSCOPE.QuestionNumber onClick={() => onQuesClick(index)}>
                    <CHAPTERSCOPE.CheckBox $isChecked={opt} style={{ marginRight: `0.75rem` }}>
                      {opt ? <FontAwesomeIcon icon={faCheck} /> : ""}
                    </CHAPTERSCOPE.CheckBox>
                    {index + 1}번
                  </CHAPTERSCOPE.QuestionNumber>
                ))}
              </CHAPTERSCOPE.QuestionList>
            ) : (
              <CHAPTERSCOPE.NoMockMsg>
                {mockList.length === 0
                  ? `모의고사를 불러올 범위를 선택해주세요.`
                  : `선택된 모의고사가 없습니다. 왼쪽에서 선택해주세요.`}
              </CHAPTERSCOPE.NoMockMsg>
            )}
          </CHAPTERSCOPE.QuestionListSection>
        </MOCKDETAIL.MockAndQuestion>
      </MOCKDETAIL.Wrapper>
    </SM.SelectWrapper>
  );
};

export default ByOrder;

const SM = {
  Wrapper: styled.div`
    background: white;
    overflow: hidden;
    width: 86.5rem;
    height: 69rem;
    display: flex;
    flex-direction: column;
  `,

  /* 모달 내용 스타일 */
  TitleLine: styled.div`
    background-color: white;
    height: 7rem;
    width: 100%;
    padding-inline: 3rem;
    display: flex;
    align-items: center;
    border-top: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.gray20};
  `,
  SelectModeBtn: styled.button`
    font-size: 1.8rem;
    font-weight: 600;
    color: ${({ theme, $isOn }) => ($isOn ? theme.colors.mainColor : theme.colors.gray60)};
  `,
  DeleteAllBtn: styled.button`
    width: 14rem;
    height: 5rem;
    border-radius: 0.4rem;
    margin-left: auto;
    border: 0.1rem solid ${({ theme }) => theme.colors.unselected};
    font-size: 1.8rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.unselected};
  `,

  SelectWrapper: styled.div`
    display: flex;
    flex-direction: column;
  `,
  SubjectSection: styled.div`
    display: flex;
    flex-direction: column;
    padding: 4rem 2rem;
    border-right: 0.025rem solid ${({ theme }) => theme.colors.gray20};
    border-bottom: 0.025rem solid ${({ theme }) => theme.colors.gray20};
    height: 40rem;
  `,
  YearSection: styled.div`
    display: flex;
    flex-direction: column;
    padding: 4rem 2rem;
    border-right: 0.025rem solid ${({ theme }) => theme.colors.gray20};
    border-bottom: 0.025rem solid ${({ theme }) => theme.colors.gray20};
    height: 40rem;
  `,
  MonthSection: styled.div`
    display: flex;
    flex-direction: column;
    padding: 4rem 2rem;
    border-right: 0.025rem solid ${({ theme }) => theme.colors.gray20};
    border-bottom: 0.025rem solid ${({ theme }) => theme.colors.gray20};
    height: 40rem;
  `,
  QuesAttSection: styled.div`
    display: flex;
    flex-direction: column;
    padding: 4rem 2rem;
    border-bottom: 0.025rem solid ${({ theme }) => theme.colors.gray20};
    height: 40rem;
  `,
  PublisherLine: styled.div`
    padding: 2rem;
    display: flex;
    flex-direction: column;
    height: 13rem;
    border-bottom: 0.025rem solid ${({ theme }) => theme.colors.gray20};
  `,
  LabelLine: styled.div`
    display: flex;
    flex-direction: row;
  `,
  OptionLabel: styled.div`
    margin-right: 1rem;
    font-size: 1.8rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray};
  `,
  DetailLabel: styled.div`
    font-size: 1.6rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray40};
  `,
  OneLineContainer: styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-top: 2.5rem;
    :nth-child(n) {
      width: 16rem;
    }
  `,
  TwoLineContainer: styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-top: 2.5rem;
    :nth-child(n) {
      width: 8.5rem;
    }
  `,
  HorizentalContainer: styled.div`
    display: flex;
    flex-direction: row;
    gap: 1rem;
  `,
  ListedOption: styled.button`
    flex: 1;
    height: 4.5rem;
    border-radius: 0.4rem;
    border: 0.1rem solid ${({ $isSelected, theme }) => ($isSelected ? theme.colors.mainColor : theme.colors.unselected)};
    font-size: 1.7rem;
    font-weight: bold;
    background-color: ${({ $isSelected, theme }) => ($isSelected ? theme.colors.brightMain : "white")};
    color: ${({ $isSelected, theme }) => ($isSelected ? theme.colors.mainColor : theme.colors.unselected)};
    ${({ $isTwoFrame }) =>
      $isTwoFrame &&
      css`
        &:nth-child(n) {
          grid-column: span 2;
          width: 18rem;
        }
      `}
  `,
  MoreOption: styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    height: 4.5rem;
    border-radius: 0.4rem;
    border: 0.1rem solid ${({ $isSelected, theme }) => ($isSelected ? theme.colors.mainColor : theme.colors.unselected)};
    font-size: 1.7rem;
    font-weight: bold;
    background-color: ${({ $isSelected, theme }) => ($isSelected ? theme.colors.brightMain : "white")};
    color: ${({ $isSelected, theme }) => ($isSelected ? theme.colors.mainColor : theme.colors.unselected)};
    cursor: pointer;
  `,

  ButtonLine: styled.div`
    background-color: white;
    height: 9rem;
    width: 100%;
    padding-inline: 3rem;
    display: flex;
    align-items: center;
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.gray20};
  `,
  InitBtn: styled.button`
    width: 13rem;
    height: 5rem;
    border-radius: 0.4rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.unselected};
    font-size: 1.8rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.unselected};
  `,
  WarningText: styled.div`
    font-size: 1.8rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.warning};
    margin-left: auto;
  `,
  ConfirmBtn: styled.button`
    width: 16rem;
    height: 5rem;
    border-radius: 0.4rem;
    margin-left: 2rem;
    font-size: 1.8rem;
    font-weight: bold;
    color: white;
    background-color: ${({ theme }) => theme.colors.mainColor};
    :disabled {
      cursor: not-allowed;
    }
  `,
};
const MOCKDETAIL = {
  Wrapper: styled.div``,
  NumberLine: styled.div`
    display: flex;
    flex-direction: row;
    height: 6rem;
    align-items: center;
    padding-left: 1.5rem;
    border-bottom: solid ${({ $isHidden, theme }) => ($isHidden ? `0rem` : `0.1rem ${theme.colors.gray20}`)};
    overflow: hidden;
  `,
  NumberLabel: styled.button`
    height: 4rem;
    font-size: 1.8rem;
    font-weight: 600;
    width: 12rem;
    margin-right: 1rem;
    border-right: 0.01rem solid black;
    color: ${({ theme }) => theme.colors.deepDark};
  `,
  RowScrollBar: styled.div`
    width: 72rem;
    height: 5rem;
    overflow: hidden;
    align-items: center;

    &:hover {
      overflow-x: scroll;
    }
    &::-webkit-scrollbar {
      height: 0rem; /* 세로 스크롤바의 너비 */
    }
  `,
  NumberBtnContainer: styled.div`
    width: max-content;
    height: 5rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 1rem;
    padding-right: 1.5rem;
  `,
  NumberBtn: styled.button`
    width: 5.2rem;
    height: 4rem;
    font-size: 1.75rem;
    font-weight: 600;
    border-radius: 3rem;
    border: solid
      ${({ theme, $isChecked }) => ($isChecked ? `0.2rem ${theme.colors.mainColor}` : `0.01rem ${theme.colors.gray20}`)};
    color: ${({ theme, $isChecked }) => ($isChecked ? theme.colors.mainColor : theme.colors.gray40)};
  `,
  ToTheEndBtn: styled.button``,
  MockAndQuestion: styled.div`
    display: flex;
    flex-direction: row;
  `,
};
const CHAPTERSCOPE = {
  ScopeSection: styled.div`
    background-color: white;
    display: flex;
    flex-direction: row;
  `,
  MockListSection: styled.div`
    background-color: white;
    width: 30rem;
    height: 55rem;
    border-right: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    overflow: hidden;
    &:hover {
      overflow-y: auto;
    }
    &::-webkit-scrollbar {
      width: 1rem;
      display: block;
    }
    ::-webkit-scrollbar-track,
    ::-webkit-scrollbar-button {
      display: none;
    }
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected};
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor};
    }
  `,
  QuestionListSection: styled.div`
    width: 56.25rem;
    height: 55rem;
    overflow: hidden;
  `,
  QuesSectionTitle: styled.div`
    font-size: 1.8rem;
    font-weight: 600;
    padding-left: 3rem;
    height: 5rem;
    display: flex;
    align-items: center;
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    margin-bottom: 2rem;
  `,
  QuestionList: styled.div`
    width: 56.25rem;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
    padding-left: 3rem;
  `,
  ChapterLine: styled.div`
    width: 30rem;
    background-color: ${({ $level, $isShowing, theme }) =>
      $level === 0 ? theme.colors.gray05 : $isShowing ? theme.colors.lightMain : `white`};
    height: 4.5rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 1.8rem;
    //border: 0.1rem black solid;
    padding-left: ${({ $level }) => $level * 1.5 + 1.5}rem;
    padding-right: 1rem;
    cursor: ${({ $level }) => ($level ? `pointer` : `default`)};
    ${({ $level, theme }) =>
      $level !== 0 &&
      css`
        &:hover div {
          color: ${theme.colors.mainColor};
          font-weight: bold;
        }
      `}
  `,
  ExpansionSection: styled.div`
    height: 4rem;
    width: 5rem;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: ${({ $isExpanded, theme }) => ($isExpanded ? theme.colors.deepDark : theme.colors.unselected)};
    cursor: pointer;
  `,
  CheckBox: styled.a`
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
    overflow: hidden;
    &:hover {
      border: 0.2rem ${({ theme }) => theme.colors.mainColor} solid;
    }
  `,
  DescriptionBox: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 4.5rem;
    margin-left: 0.5rem;
    font-size: 1.5rem;
    font-weight: 600;
    width: 22.7rem;
    color: ${({ theme }) => theme.colors.gray50};
  `,
  MockAndQuestion: styled.div`
    width: 56.4rem;
    margin-bottom: auto;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap; /* 줄 바꿈을 허용 */
    justify-content: flex-start;
    align-items: center;
    padding-left: 3rem;
    padding-top: 5rem;
  `,
  QuestionNumber: styled.div`
    width: 9rem;
    height: 3rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 1.6rem;
    font-weight: 600;
    margin-bottom: 3rem;
    margin-right: 0.5rem;
    cursor: pointer;
  `,
  NoMockMsg: styled.div`
    font-size: 1.8rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.warning};
    margin-left: 3rem;
  `,
};
