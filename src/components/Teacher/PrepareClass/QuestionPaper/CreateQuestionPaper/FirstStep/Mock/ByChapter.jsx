import React, { useEffect, useRef } from "react";
import styled, { css, keyframes } from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCaretDown, faCaretRight, faCircle, faXmark } from "@fortawesome/free-solid-svg-icons";

const ByChapter = ({ mockList, setMockList, mockChapters, setMockChapters, setSelectedChapters }) => {
  // 1. 상태 업데이트를 위한 유틸리티 함수들
  const setSelectedRecursively = (chapter, selected) => {
    return {
      ...chapter,
      selected,
      expansion: selected,
      children: chapter.children ? chapter.children.map((child) => setSelectedRecursively(child, selected)) : [],
    };
  };

  const updateChapterSelection = (chapter, targetId, select) => {
    if (chapter.id === targetId) {
      // 클릭된 챕터와 모든 하위 챕터의 상태를 업데이트
      return setSelectedRecursively(chapter, select);
    }

    if (chapter.children.length > 0) {
      // 하위 챕터들을 재귀적으로 업데이트
      const updatedChildren = chapter.children.map((child) => updateChapterSelection(child, targetId, select));

      // 모든 하위 챕터가 선택된 경우 상위 챕터도 선택
      const allChildrenSelected = updatedChildren.every((child) => child.selected);

      return {
        ...chapter,
        selected: allChildrenSelected,
        children: updatedChildren,
      };
    }
    // 하위 챕터가 없는 경우 현재 챕터만 반환
    return { ...chapter };
  };
  const collectSelectedChapters = (chapters, depth = 1) => {
    let selectedChapters = [];

    chapters.forEach((chapter) => {
      const children = Array.isArray(chapter.children) ? chapter.children : [];
      const isLeaf = children.length === 0;

      if (depth >= 4 && isLeaf && chapter.selected) {
        selectedChapters.push({
          id: chapter.id,
          description: chapter.description,
        });
      }

      if (children.length > 0) {
        selectedChapters = selectedChapters.concat(collectSelectedChapters(children, depth + 1));
      }
    });

    return selectedChapters;
  };
  const onChapterClick = (thisChap) => {
    const isSelecting = !thisChap.selected;
    const updatedChapters = mockChapters.map((chapter) => updateChapterSelection(chapter, thisChap.id, isSelecting));

    const selectedChapters = collectSelectedChapters(updatedChapters);
    console.log("Selected Chapters:", selectedChapters);
    setMockChapters(updatedChapters);
    setSelectedChapters(selectedChapters);
  };
  const onExpansion = (thisChap) => {
    const toggleExpansionRecursively = (chapters) => {
      return chapters.map((chapter) => {
        if (chapter.id === thisChap.id) {
          return { ...chapter, expansion: !chapter.expansion };
        } else {
          return {
            ...chapter,
            children: toggleExpansionRecursively(chapter.children),
          };
        }
      });
    };

    const updatedChapter = toggleExpansionRecursively(mockChapters);
    setMockChapters(updatedChapter);
  };

  const ChapterBox = ({ thisChap, level }) => {
    return (
      <CQP.ChapterLine
        $level={level - 1}
        onClick={() => {
          thisChap.children.length > 0 && onExpansion(thisChap);
        }}
      >
        {thisChap.children.length > 0 ? (
          <CQP.ExpansionSection $isExpanded={thisChap.expansion}>
            <FontAwesomeIcon icon={thisChap.expansion & (level < 5) ? faCaretDown : faCaretRight} />
          </CQP.ExpansionSection>
        ) : (
          <CQP.EmptyBox>
            <FontAwesomeIcon icon={faCircle} />
          </CQP.EmptyBox>
        )}
        <CQP.CheckBox
          onClick={(e) => {
            e.stopPropagation();
            onChapterClick(thisChap);
          }}
          $isChecked={thisChap.selected}
        >
          {thisChap.selected ? <FontAwesomeIcon icon={faCheck} /> : ""}
        </CQP.CheckBox>
        <CQP.DescriptionBox $isChecked={thisChap.selected}>{thisChap.description}</CQP.DescriptionBox>
      </CQP.ChapterLine>
    );
  };
  const renderChapters = (chapters, level = 1) => {
    return chapters.map((chapter) => (
      <CQP.ChapterContainer key={chapter.id}>
        <ChapterBox thisChap={chapter} level={level} />
        {chapter.expansion && level < 5 && (
          <React.Fragment>{renderChapters(chapter.children, level + 1)}</React.Fragment>
        )}
      </CQP.ChapterContainer>
    ));
  };

  const engToKor = {
    PHYSICS: "물",
    CHEMISTRY: "화",
    BIOLOGY: "생",
    GEOGRAPHY: "지",
    SCIENCE: "고",
  };
  /*csatId: 867
    month: 3
    publisher: "평가원"
    subject: "PHYSICS"
    subjectNum: 1
    year: 2024*/
  const scrollContainerRef = useRef(null);
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;

    if (scrollContainer) {
      const onWheel = (event) => {
        event.preventDefault();
        scrollContainer.scrollLeft += event.deltaY * 0.5;
      };

      scrollContainer.addEventListener("wheel", onWheel);

      return () => {
        scrollContainer.removeEventListener("wheel", onWheel);
      };
    }
  }, []);
  const onDeleteMock = (csatId) => {
    const updatedList = mockList.filter((mock) => mock.csatId !== csatId);
    setMockList(updatedList);
  };
  return (
    <React.Fragment>
      <ML.ListLine>
        <ML.RowScrollBar ref={scrollContainerRef}>
          <ML.ListContainer>
            {mockList.map((mock) => (
              <ML.MockBox key={mock.csatId}>
                <ML.MockGrade>
                  {engToKor[mock.subject]}
                  {mock.subjectNum}
                </ML.MockGrade>
                <ML.MockDes>{`${mock.publisher} ${mock.year - 2000}년 ${mock.month}월`}</ML.MockDes>
                <ML.DeleteBtn onClick={() => onDeleteMock(mock.csatId)}>
                  <FontAwesomeIcon icon={faXmark} />
                </ML.DeleteBtn>
              </ML.MockBox>
            ))}
            {mockList.map((mock) => (
              <ML.MockBox key={mock.csatId}>
                <ML.MockGrade>
                  {engToKor[mock.subject]}
                  {mock.subjectNum}
                </ML.MockGrade>
                <ML.MockDes>{`${mock.publisher} ${mock.year - 2000}년 ${mock.month}월`}</ML.MockDes>
                <ML.DeleteBtn onClick={() => onDeleteMock(mock.csatId)}>
                  <FontAwesomeIcon icon={faXmark} />
                </ML.DeleteBtn>
              </ML.MockBox>
            ))}
            {mockList.map((mock) => (
              <ML.MockBox key={mock.csatId}>
                <ML.MockGrade>
                  {engToKor[mock.subject]}
                  {mock.subjectNum}
                </ML.MockGrade>
                <ML.MockDes>{`${mock.publisher} ${mock.year - 2000}년 ${mock.month}월`}</ML.MockDes>
                <ML.DeleteBtn onClick={() => onDeleteMock(mock.csatId)}>
                  <FontAwesomeIcon icon={faXmark} />
                </ML.DeleteBtn>
              </ML.MockBox>
            ))}
          </ML.ListContainer>
        </ML.RowScrollBar>
      </ML.ListLine>
      <ML.ChapterSection>
        {mockChapters.length > 0 ? (
          renderChapters(mockChapters)
        ) : (
          <CQP.ChapterContainer>
            <CQP.ChapterLine $level={0}>
              <CQP.EmptyBox>
                <FontAwesomeIcon icon={faCircle} />
              </CQP.EmptyBox>
              <CQP.DescriptionBox>단원을 불러오는 중입니다. 잠시만 기다려주세요.</CQP.DescriptionBox>
            </CQP.ChapterLine>
          </CQP.ChapterContainer>
        )}
      </ML.ChapterSection>
    </React.Fragment>
  );
};

export default ByChapter;

const ML = {
  ListLine: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-left: 1.5rem;
    height: 5rem;
    overflow: hidden;
    background-color: ${({ theme }) => theme.colors.gray10};
  `,
  RowScrollBar: styled.div`
    width: 82.5rem;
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
  ListContainer: styled.div`
    height: 5rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    width: max-content;
  `,
  ChapterSection: styled.div`
    width: 86.5rem;
    height: 56.3rem;
    margin-top: 0.5rem;
    overflow-y: auto;
    &::-webkit-scrollbar {
      width: 1rem;
    }
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected};
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor};
    }
  `,
  MockBox: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-left: 1rem;
    height: 4rem;
  `,
  MockGrade: styled.div`
    font-size: 1.6rem;
    padding-inline: 0.25rem;
    border-right: 0.1rem ${({ theme }) => theme.colors.unselected} solid;
    text-align: center;
    display: flex;
    align-items: center;
    height: 2.2rem;
  `,
  MockDes: styled.div`
    margin-left: 0.5rem;
    font-size: 1.6rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  DeleteBtn: styled.button`
    width: 3rem;
    height: 3rem;
    font-size: 1.6rem;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
};
const CQP = {
  Wrapper: styled.div`
    overflow-y: auto;
    width: 96%;
    height: 61.5rem;
    padding-left: 1rem;
    &::-webkit-scrollbar {
      width: 1.5rem;
    }
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected};
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor};
    }
  `,
  ChapterContainer: styled.div`
    ${({ theme }) =>
      css`
        animation: ${keyframes`
      0% {
        background-color:${theme.colors.brightMain};
      }
      100% {
        background-color: none;
      }`} 1s ease-in-out;
        transition: background-color 1s ease-in-out;
      `}
  `,

  ChapterLine: styled.div`
    height: 4.5rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 1.8rem;
    margin-left: ${({ $level }) => $level * 2.8}rem;
  `,
  ExpansionSection: styled.div`
    width: 3rem;
    text-align: center;
    align-content: center;
    justify-items: center;
    font-size: 2rem;
    color: ${({ $isExpanded, theme }) => ($isExpanded ? theme.colors.deepDark : theme.colors.unselected)};
    cursor: pointer;
  `,
  EmptyBox: styled.div`
    width: 3rem;
    text-align: center;
    align-content: center;
    justify-items: center;
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.unselected};
    cursor: default;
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
    overflow: hidden;
    cursor: pointer;
    &:hover {
      border: 0.2rem ${({ theme }) => theme.colors.mainColor} solid;
    }
  `,
  DescriptionBox: styled.div`
    margin-left: 0.75rem;
    font-size: 1.75rem;
    font-weight: 600;
    color: ${({ $isChecked, theme }) => ($isChecked ? theme.colors.gray90 : theme.colors.gray50)};
    width: 60rem;
    cursor: pointer;
    &:hover {
      color: ${({ theme }) => theme.colors.mainColor};
    }
  `,
};
