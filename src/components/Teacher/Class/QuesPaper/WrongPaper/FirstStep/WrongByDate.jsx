import { useEffect, useState } from "react";
import styled from "styled-components";
import { ko } from "date-fns/locale";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretLeft, faCaretRight } from "@fortawesome/free-solid-svg-icons";

const WrongByDate = ({ papers, setSelectedConceptList, setSelectedQuestionList, selectedRange, setSelectedRange }) => {
  const today = new Date();
  const lastWeek = today;
  lastWeek.setDate(today.getDate() - 14);

  useEffect(() => {
    if (!selectedRange.from || !selectedRange.to) return;

    const midnight = new Date(selectedRange.to);
    midnight.setDate(midnight.getDate() + 1);

    let selectedPapers = papers.filter((paper) => {
      const paperDate = new Date(paper.createdAt);
      return paperDate >= selectedRange.from && paperDate < midnight;
    });
    let selectedWrongQuestions = [];
    selectedPapers.forEach((paper) => {
      selectedWrongQuestions = [
        ...selectedWrongQuestions,
        { paperId: paper.id, questions: paper.answerResponseDtos.filter((ques) => ques.rightAnswer === false) },
      ];
    });
    const uniqueSortedConceptList = [
      ...new Set(selectedWrongQuestions.flatMap((paper) => paper.questions.map((ques) => ques.chapterId))),
    ].sort((a, b) => a - b);
    setSelectedConceptList(uniqueSortedConceptList);
    console.log("uniqueSortedConceptList", uniqueSortedConceptList);

    const uniqueSortedQuestionList = Array.from(
      new Map(selectedWrongQuestions.flatMap((paper) => paper.questions).map((obj) => [obj.questionId, obj])).values()
    );
    setSelectedQuestionList(uniqueSortedQuestionList.map((ques) => ({ ...ques, id: ques.questionId })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRange]);

  return (
    <BD.Wrapper>
      <BD.InfoLine>１년 이내의 학습지에서 오답 문제를 선택합니다.</BD.InfoLine>
      <RangeCalendar selectedRange={selectedRange} setSelectedRange={setSelectedRange} />
    </BD.Wrapper>
  );
};

export default WrongByDate;

// 날짜 선택 범위 컴포넌트 분리
const RangeCalendar = ({ selectedRange, setSelectedRange }) => {
  const minimumMonth = new Date(2024, 6);
  const nextMinMonth = new Date(2024, 7);
  const today = new Date();
  const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastMonth = new Date(thisMonth.getFullYear(), thisMonth.getMonth() - 1, 1);

  console.log((selectedRange.from === selectedRange.to) & (selectedRange.from !== null));
  const [firstMonth, setFirstMonth] = useState(
    (selectedRange.from === selectedRange.to) & (selectedRange.from !== null)
      ? new Date(selectedRange.to.getFullYear(), selectedRange.to.getMonth() - 1, 1)
      : selectedRange.from || lastMonth
  );
  const [secondMonth, setSecondMonth] = useState(selectedRange.to || thisMonth);

  const handleFirstMonthChange = (month) => {
    setFirstMonth(month);
    if (secondMonth <= month) {
      const minSecondMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
      setSecondMonth(minSecondMonth);
    }
  };

  const handleSecondMonthChange = (month) => {
    setSecondMonth(month);
    if (firstMonth >= month) {
      const maxFirstMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
      setFirstMonth(maxFirstMonth);
    }
  };
  const handleFirstPrevMonth = () => {
    setFirstMonth((prevMonth) => {
      const newMonth = new Date(prevMonth.getFullYear(), prevMonth.getMonth() - 1, 1);
      return newMonth;
    });
  };

  const handleFirstNextMonth = () => {
    if (firstMonth >= new Date(secondMonth.getFullYear(), secondMonth.getMonth() - 1, 1)) {
      const minSecondMonth = new Date(firstMonth.getFullYear(), firstMonth.getMonth() + 2, 1);
      setSecondMonth(minSecondMonth);
    }
    setFirstMonth((prevMonth) => {
      const newMonth = new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 1);
      return newMonth;
    });
  };
  const handleSecondPrevMonth = () => {
    if (firstMonth >= new Date(secondMonth.getFullYear(), secondMonth.getMonth() - 1, 1)) {
      const maxFirstMonth = new Date(secondMonth.getFullYear(), secondMonth.getMonth() - 2, 1);
      setFirstMonth(maxFirstMonth);
    }
    setSecondMonth((prevMonth) => {
      const newMonth = new Date(prevMonth.getFullYear(), prevMonth.getMonth() - 1, 1);
      return newMonth;
    });
  };
  const handleSecondNextMonth = () => {
    setSecondMonth((prevMonth) => {
      const newMonth = new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 1);
      return newMonth;
    });
  };

  return (
    <RC.CalendarWrapper>
      <RC.StyledWrapper>
        <RC.TopLine>
          <RC.NavBtn $isLeft={true} onClick={handleFirstPrevMonth} disabled={firstMonth <= minimumMonth}>
            <FontAwesomeIcon icon={faCaretLeft} style={{ marginRight: `0.5rem` }} />
            {String(firstMonth.getMonth() === 0 ? 12 : firstMonth.getMonth())}월
          </RC.NavBtn>
          <RC.Test>{`${String(firstMonth.getFullYear())}년 ${String(firstMonth.getMonth() + 1)}월`}</RC.Test>
          <RC.NavBtn $isLeft={false} onClick={handleFirstNextMonth} disabled={firstMonth >= lastMonth}>
            {String(firstMonth.getMonth() === 11 ? 1 : firstMonth.getMonth() + 2)}월
            <FontAwesomeIcon icon={faCaretRight} style={{ marginLeft: `0.5rem` }} />
          </RC.NavBtn>
        </RC.TopLine>
        <DayPicker
          className={{
            selected: `text-red`,
          }}
          locale={ko}
          mode="range"
          selected={selectedRange}
          onSelect={(range) => {
            if (!range) {
              setSelectedRange({ from: null, to: null });
            } else {
              setSelectedRange(range);
            }
          }}
          defaultMonth={today}
          month={firstMonth}
          onMonthChange={handleFirstMonthChange}
          startMonth={minimumMonth}
          endMonth={lastMonth}
        />
      </RC.StyledWrapper>
      <RC.StyledWrapper>
        <RC.TopLine>
          <RC.NavBtn $isLeft={true} onClick={handleSecondPrevMonth} disabled={secondMonth <= nextMinMonth}>
            <FontAwesomeIcon icon={faCaretLeft} style={{ marginRight: `0.5rem` }} />
            {String(secondMonth.getMonth() === 0 ? 12 : secondMonth.getMonth())}월
          </RC.NavBtn>
          <RC.Test>{`${String(secondMonth.getFullYear())}년 ${String(secondMonth.getMonth() + 1)}월`}</RC.Test>
          <RC.NavBtn $isLeft={false} onClick={handleSecondNextMonth} disabled={secondMonth >= thisMonth}>
            {String(secondMonth.getMonth() === 11 ? 1 : secondMonth.getMonth() + 2)}월
            <FontAwesomeIcon icon={faCaretRight} style={{ marginLeft: `0.5rem` }} />
          </RC.NavBtn>
        </RC.TopLine>
        <DayPicker
          locale={ko}
          mode="range"
          selected={selectedRange}
          onSelect={(range) => {
            if (!range) {
              setSelectedRange({ from: null, to: null });
            } else if ((!range?.from || range.from < today) && (!range?.to || range.to < today)) {
              setSelectedRange(range);
            }
          }}
          month={secondMonth}
          onMonthChange={handleSecondMonthChange}
          defaultMonth={today}
          startMonth={nextMinMonth}
          endMonth={today}
          modifiers={{
            future: (date) => date > today,
          }}
          modifiersClassNames={{
            future: "future-day",
            selected: "selected-range",
          }}
        />
      </RC.StyledWrapper>
    </RC.CalendarWrapper>
  );
};

const BD = {
  Wrapper: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  `,
  InfoLine: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    height: 4rem;
    border-bottom: 0.04rem solid ${({ theme }) => theme.colors.gray20};
    padding-left: 2.5rem;
    font-size: 1.4rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray50};
  `,
};
const RC = {
  CalendarWrapper: styled.div`
    display: flex;
    gap: 4rem;
    margin-top: 5rem;
  `,
  StyledWrapper: styled.div`
    height: 40rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    border: 0.1rem solid ${({ theme }) => theme.colors.gray15};
    border-radius: 0.5rem;
    padding-bottom: 1.5rem;
    .future-day {
      color: ${({ theme }) => theme.colors.gray15};
      border-radius: 3rem;
      &:hover {
        background-color: ${({ theme }) => theme.colors.softWarning};
        color: ${({ theme }) => theme.colors.warning};
      }
    }
    .rdp-root {
      --rdp-accent-color: ${({ theme }) => theme.colors.mainColor};
      --rdp-accent-background-color: ${({ theme }) => theme.colors.middleMain};
      --rdp-today-color: ${({ theme }) => theme.colors.warning};
    }
    .rdp-nav {
      display: none; /* ✅ 네비게이션 버튼 숨기기 */
    }
  `,
  TopLine: styled.div`
    display: flex;
    width: 35rem;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    margin-bottom: -1.5rem;
    background-color: ${({ theme }) => theme.colors.middleMain};
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.gray15};
    height: 7rem;
  `,
  Test: styled.div`
    font-size: 2.5rem;
    font-weight: 600;
    color: black;
    margin-inline: auto;
  `,
  NavBtn: styled.button`
    font-size: 1.8rem;
    font-weight: 600;
    color: black;
    width: 7rem;
    display: flex;
    align-items: center;
    justify-content: ${({ $isLeft }) => ($isLeft ? `left` : `right`)};
    &:disabled {
      color: gray;
      opacity: 0.5; /* 버튼을 흐리게 */
      cursor: not-allowed; /* 마우스 커서 변경 */
    }
  `,
};
