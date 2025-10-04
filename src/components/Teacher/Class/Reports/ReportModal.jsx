import React, { useState } from "react";
import styled from "styled-components";

const ReportModal = () => {
  const [bonus, setBonus] = useState(0);

  const tags1 = [
    "기본",
    "연습문제",
    "숙제",
    "연산",
    "입학TEST",
    "일일TEST",
    "주간TEST",
    "단원TEST",
    "총괄TEST",
    "내신대비",
    "모의고사",
    "모의고사 쌍둥이",
    "수능대비",
    "단원별 취약",
    "기간별 오답",
    "학습지 오답",
    "교재 오답",
    "기타",
  ];
  const tags2 = [
    "주별 분석",
    "단원별 분석",
    "난이도별 분석",
    "단원별 세부 페이지",
    "학습 내역",
    "영역별 분석 (내용 영역·행동 영역)",
  ];
  // eslint-disable-next-line no-unused-vars
  const records = tags1.map((tag) => ({ tag: tag, checked: true }));
  // eslint-disable-next-line no-unused-vars
  const analysis = tags2.map((tag) => ({ tag: tag, checked: true }));

  const handleBonusChange = (delta) => {
    setBonus((prev) => Math.max(0, prev + delta));
  };

  return (
    <ModalOverlay>
      <Wrapper>
        <Title>가나다 학생 보고서 만들기</Title>

        <Section>
          <Label>기간 (필수)</Label>
          <Row>
            <label>
              <input type="radio" name="period" defaultChecked /> 월 선택
            </label>
            <label>
              <input type="radio" name="period" /> 기간 선택
            </label>
            <Select>
              <option>2023년 08월</option>
            </Select>
          </Row>
        </Section>

        <Section>
          <Label>학습 기록 (필수)</Label>
          <Row>
            <label>
              <input type="checkbox" defaultChecked /> 전체 선택
            </label>
          </Row>
          <TagGroup>
            {tags1.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagGroup>
        </Section>

        <Section>
          <Label>내용 구성 (필수)</Label>
          <Row>
            <label>
              <input type="checkbox" defaultChecked /> 전체 선택
            </label>
          </Row>
          <TagGroup>
            {tags2.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </TagGroup>
        </Section>

        <Section>
          <Label>가산점</Label>
          <Row>
            <ControlBtn onClick={() => handleBonusChange(-1)}>-</ControlBtn>
            <BonusInput type="number" readOnly value={bonus} />
            <span>%</span>
            <ControlBtn onClick={() => handleBonusChange(1)}>+</ControlBtn>
          </Row>
        </Section>

        <NextButton>다음 단계 →</NextButton>
      </Wrapper>
    </ModalOverlay>
  );
};

export default ReportModal;

// styled-components

const ModalOverlay = styled.div`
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
`;
const Wrapper = styled.div`
  width: 800px;
  margin: 2rem auto;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 0 16px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
`;

const Section = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.div`
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
`;

const Select = styled.select`
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
`;

const TagGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Tag = styled.div`
  padding: 0.4rem 1rem;
  background: #e6f3fe;
  border: 1px solid #b3dbfc;
  border-radius: 20px;
  font-size: 0.9rem;
  cursor: pointer;

  &:hover {
    background: #d0e9fc;
  }
`;

const ControlBtn = styled.button`
  padding: 0.3rem 0.7rem;
  font-size: 1rem;
  background: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
`;

const BonusInput = styled.input`
  width: 50px;
  text-align: center;
  font-size: 1rem;
`;

const NextButton = styled.button`
  float: right;
  margin-top: 1rem;
  padding: 0.8rem 2rem;
  font-weight: bold;
  color: white;
  background: #00bfff;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #00a8dd;
  }
`;
