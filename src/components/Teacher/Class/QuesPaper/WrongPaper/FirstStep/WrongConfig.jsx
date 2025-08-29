import React, { useState } from "react";
import styled from "styled-components";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faMinus, faPlus, faX, faO } from "@fortawesome/free-solid-svg-icons";

const WrongConfig = ({
  byDate = true,
  configMethod,
  setConfigMethod,
  selectedQuestionList,
  selectedConceptList,
  chooseTemplate = () => console.log("chooseTemplate"),
  createInstantly = () => console.log("createInstantly"),
  createAfterEdit = () => console.log("createAfterEdit"),
  selectedRange,
  selectedPaperNumber,
  quesTypes,
  setQuesTypes,
  presentImmediately,
  setPresentImmediately,
  template,
}) => {
  //디테일 부분
  const configMethods = ["byConcept", "byNumber", "justQuestions"];
  const quesTypeOptions = ["MULTIPLE", "SUBJECTIVE", "DESCRIPTIVE"];
  const typeToKorean = { MULTIPLE: "선택형", SUBJECTIVE: "단답형", DESCRIPTIVE: "서술형" };

  const [quesPerConcept, setQeusPerConcept] = useState(3);
  const [totalQuesNum, setTotalQuesNum] = useState(150);
  const changeQPC = (e) => {
    const inputValue = e.target.value;
    const numericValue = Number(inputValue);
    const num = isNaN(numericValue) ? 3 : Math.max(0, Math.min(10, numericValue));
    setQeusPerConcept(num);
  };
  const changeQuesNum = (value) => {
    const inputValue = value;
    const numericValue = Number(inputValue);

    // 숫자가 아니면 150을 사용, 그렇지 않으면 10과 150 사이의 숫자로 제한
    const num = isNaN(numericValue) ? 150 : Math.max(10, Math.min(150, numericValue));
    setTotalQuesNum(num);
  };
  const changeQuesTypes = (e) => {
    if (quesTypes.includes(e.target.value)) setQuesTypes(quesTypes.filter((type) => type !== e.target.value));
    else setQuesTypes([...quesTypes, e.target.value]);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${String(date.getFullYear()).slice(-2)}년 ${String(date.getMonth() + 1)}월 ${String(date.getDate())}일`;
  };
  return (
    <React.Fragment>
      {byDate ? (
        <React.Fragment>
          <BPDetail.InfoLine>
            {selectedRange.from === null ? (
              `날짜를 선택하세요`
            ) : (
              <BPDetail.InfoText>
                {`${formatDate(selectedRange.from)}부터 ${formatDate(selectedRange.to)}까지`}
                <br />
                출제한 문제로 학습지를 만듭니다.
              </BPDetail.InfoText>
            )}
          </BPDetail.InfoLine>
          <BPDetail.QuesNumLine>
            선택한 기간의 틀린 문제 수{" "}
            <BPDetail.QuesNumber style={{ marginLeft: `0.5rem` }}>{selectedQuestionList.length}</BPDetail.QuesNumber>개
          </BPDetail.QuesNumLine>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <BPDetail.InfoLine>
            선택한 {selectedPaperNumber}개의 학습지의 틀린 문제로 오답 학습지를 만듭니다.
          </BPDetail.InfoLine>
          <BPDetail.QuesNumLine>
            선택한 학습지의 틀린 문제 수{" "}
            <BPDetail.QuesNumber style={{ marginLeft: `0.5rem` }}>{selectedQuestionList.length}</BPDetail.QuesNumber>개
          </BPDetail.QuesNumLine>
        </React.Fragment>
      )}

      <BPDetail.SettingSection>
        <BPDetail.DescriptionLine>유형별로 고르게 구성된 오답학습지를 만듭니다.</BPDetail.DescriptionLine>
        <BPDetail.Container>
          <BPDetail.GroupBtn onClick={() => setConfigMethod(configMethods[0])}>
            <BPDetail.RadioBtn $isChecked={configMethod === configMethods[0]}>
              {configMethod === configMethods[0] && <FontAwesomeIcon icon={faCircle} />}
            </BPDetail.RadioBtn>
            유형별 오답관리
          </BPDetail.GroupBtn>
          <BPDetail.SetBox
            onClick={() => setConfigMethod(configMethods[0])}
            $isChecked={configMethod === configMethods[0]}
          >
            틀린 유형 {selectedConceptList.length}개 <FontAwesomeIcon icon={faX} />
            <BPDetail.PlusMinusBtn onClick={() => quesPerConcept > 1 && setQeusPerConcept((prev) => prev - 1)}>
              <FontAwesomeIcon icon={faMinus} />
            </BPDetail.PlusMinusBtn>
            <BPDetail.QuesNumPerConcept value={quesPerConcept} onChange={(e) => changeQPC(e)} />
            <BPDetail.PlusMinusBtn onClick={() => quesPerConcept < 10 && setQeusPerConcept((prev) => prev + 1)}>
              <FontAwesomeIcon icon={faPlus} />
            </BPDetail.PlusMinusBtn>
            문제
          </BPDetail.SetBox>
          <BPDetail.GroupBtn onClick={() => setConfigMethod(configMethods[1])}>
            <BPDetail.RadioBtn $isChecked={configMethod === configMethods[1]}>
              {configMethod === configMethods[1] && <FontAwesomeIcon icon={faCircle} />}
            </BPDetail.RadioBtn>
            총 문제 수 기준
            <BPDetail.SubText style={{ marginLeft: `1rem`, marginBottom: `0.2rem` }}>
              틀린 유형에서 출제
            </BPDetail.SubText>
          </BPDetail.GroupBtn>
          <BPDetail.SetBox
            $isChecked={configMethod === configMethods[1]}
            onClick={() => setConfigMethod(configMethods[1])}
          >
            <BPDetail.TotalNumInput value={totalQuesNum} onChange={(e) => changeQuesNum(e.target.value)} />
            문제 <BPDetail.SubText>최대 문제 수 150개</BPDetail.SubText>
          </BPDetail.SetBox>

          <BPDetail.GroupBtn style={{ marginTop: `1.5rem`, cursor: `default`, marginRight: 0 }}>
            <FontAwesomeIcon icon={faMinus} style={{ marginLeft: `0.25rem`, marginRight: `1rem` }} />
            문제 타입
            <BPDetail.AutoGrading
              $isAuto={quesTypes.length === 1 && quesTypes[0] === "MULTIPLE"}
              onClick={() => {
                setQuesTypes(["MULTIPLE"]);
              }}
            >
              자동 채점 <FontAwesomeIcon icon={quesTypes.length === 1 && quesTypes[0] === "MULTIPLE" ? faO : faX} />
            </BPDetail.AutoGrading>
          </BPDetail.GroupBtn>
          <BPDetail.SettingLine>
            {quesTypeOptions.map((opt) => (
              <BPDetail.DetailBtn $isSelected={quesTypes.includes(opt)} value={opt} onClick={changeQuesTypes} key={opt}>
                {typeToKorean[opt]}
              </BPDetail.DetailBtn>
            ))}
          </BPDetail.SettingLine>
        </BPDetail.Container>

        <BPDetail.GroupBtn
          onClick={() => setConfigMethod(configMethods[2])}
          style={{ marginLeft: "2rem", marginRight: "auto" }}
        >
          <BPDetail.RadioBtn $isChecked={configMethod === configMethods[2]}>
            {configMethod === configMethods[2] && <FontAwesomeIcon icon={faCircle} />}
          </BPDetail.RadioBtn>
          틀린 문제 그대로 내기
        </BPDetail.GroupBtn>
        <BPDetail.SetBox
          onClick={() => setConfigMethod(configMethods[2])}
          $isChecked={configMethod === configMethods[2]}
          style={{ height: `5rem` }}
        >
          중복 문제 없이 그대로 출제합니다.<BPDetail.SubText>문제 추가가 불가능합니다.</BPDetail.SubText>
        </BPDetail.SetBox>
      </BPDetail.SettingSection>
      <BPDetail.SummaryBox>
        학습지 문제 수{" "}
        <BPDetail.QuesNumber>
          {configMethod === configMethods[0]
            ? selectedConceptList.length * quesPerConcept
            : configMethod === configMethods[1]
            ? selectedConceptList.length === 0
              ? 0
              : totalQuesNum
            : selectedQuestionList.length}
        </BPDetail.QuesNumber>{" "}
        개
      </BPDetail.SummaryBox>
      <BPDetail.BtnLine>
        <BPDetail.GrayBtn onClick={chooseTemplate} style={{ width: `10.52rem` }}>
          {template === 1 ? `기본 템플릿` : `템플릿 ${template}번`}
        </BPDetail.GrayBtn>
        <BPDetail.GrayBtn
          disabled={selectedConceptList.length === 0}
          $available={selectedConceptList.length !== 0}
          onClick={createAfterEdit}
        >
          편집 후 만들기
        </BPDetail.GrayBtn>
        <BPDetail.GroupBtn
          onClick={() => setPresentImmediately((prev) => !prev)}
          style={{ marginLeft: `auto`, marginRight: "0.5rem" }}
        >
          <BPDetail.RadioBtn $isChecked={presentImmediately}>
            {presentImmediately && <FontAwesomeIcon icon={faCircle} />}
          </BPDetail.RadioBtn>
          바로 출제
        </BPDetail.GroupBtn>
        <BPDetail.NextStepBtn
          disabled={selectedConceptList.length === 0}
          $available={selectedConceptList.length !== 0}
          onClick={() => createInstantly(quesPerConcept, totalQuesNum)}
        >
          바로 만들기
        </BPDetail.NextStepBtn>
      </BPDetail.BtnLine>
    </React.Fragment>
  );
};

export default WrongConfig;

const BPDetail = {
  InfoLine: styled.div`
    width: 100%;
    height: 5rem;
    background-color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    font-weight: 400;
    border-bottom: 0.04rem solid ${({ theme }) => theme.colors.gray20};
  `,
  InfoText: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    line-height: 2rem;
    font-size: 1.4rem;
    font-weight: 400;
  `,
  QuesNumLine: styled.div`
    width: 100%;
    height: 5rem;
    background-color: white;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.gray50};
    border-bottom: 0.04rem solid ${({ theme }) => theme.colors.gray20};
  `,
  ListOptionLine: styled.div`
    width: 100%;
    height: 4.5rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  `,
  ListOptionBtn: styled.button`
    width: 26.5rem;
    height: 4.5rem;
    background-color: ${({ $isSelected, theme }) => ($isSelected ? `white` : theme.colors.gray00)};
    border-top: ${({ $isSelected, theme }) => ($isSelected ? `0.1rem solid ${theme.colors.gray20}` : `none`)};
    border-bottom: ${({ $isSelected, theme }) => ($isSelected ? `none` : `0.1rem solid ${theme.colors.gray20}`)};
    border-right: ${({ $isLeft, theme }) => $isLeft && `0.1rem solid ${theme.colors.gray20}`};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    font-weight: ${({ $isSelected }) => ($isSelected ? 700 : 500)};
  `,
  SettingSection: styled.div`
    width: 53rem;
    height: 50rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 1rem;
    background-color: white;
    padding-inline: 1rem;
    overflow: hidden;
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
  DescriptionLine: styled.div`
    width: 51rem;
    height: 4rem;
    border-radius: 0.5rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    color: ${({ theme }) => theme.colors.gray50};
    font-size: 1.4rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  Container: styled.div`
    width: 51rem;
    display: flex;
    flex-direction: column;
    border-radius: 0.5rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    padding: 0.5rem 2rem 1.5rem 2rem;
    margin-block: 1rem;
  `,
  Label: styled.div`
    font-size: 1.6rem;
    font-weight: 600;
    margin-top: 0.5rem;
  `,

  GroupBtn: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 1.5rem;
    font-weight: 600;
    margin-right: 1.75rem;
    cursor: pointer;
    margin-block: 1rem;
  `,
  RadioBtn: styled.div`
    width: 1.8rem;
    height: 1.8rem;
    border: ${({ $isChecked, theme }) => ($isChecked ? `0.2rem ${theme.colors.mainColor}` : `0.1rem black`)} solid;
    border-radius: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    margin-right: 1rem;
    color: ${({ theme }) => theme.colors.mainColor};
    &:hover {
      border: ${({ theme }) => `0.2rem ${theme.colors.mainColor}`} solid;
    }
  `,
  SetBox: styled.div`
    width: 48rem;
    height: 6.5rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    font-size: 1.4rem;
    font-weight: 600;
    gap: 1rem;
    color: ${({ theme }) => theme.colors.deepDark};
    background-color: ${({ $isChecked, theme }) => ($isChecked ? theme.colors.brightMain : `white`)};
    border: ${({ $isChecked, theme }) =>
        $isChecked ? `0.1rem ${theme.colors.mainColor}` : `0.1rem ${theme.colors.gray20}`}
      solid;
    cursor: pointer;
  `,
  PlusMinusBtn: styled.button`
    width: 3rem;
    height: 3rem;
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: 1.2rem;
    background-color: white;
    color: ${({ theme }) => theme.colors.gray50};
    border: ${({ theme }) => `0.1rem ${theme.colors.gray20}`} solid;
  `,
  QuesNumPerConcept: styled.input`
    width: 4.5rem;
    height: 3rem;
    border-radius: 0.5rem;
    text-align: center;
    font-size: 1.6rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray50};
    border: ${({ theme }) => `0.1rem ${theme.colors.gray20}`} solid;
  `,
  TotalNumInput: styled.input`
    width: 6rem;
    height: 3.75rem;
    border-radius: 0.5rem;
    text-align: center;
    font-size: 1.6rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray50};
    border: ${({ theme }) => `0.1rem ${theme.colors.gray20}`} solid;
  `,
  SubText: styled.p`
    font-size: 1.4rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.gray50};
  `,

  SummaryBox: styled.div`
    width: 53rem;
    height: 7rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    font-size: 2rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.deepDark};
    text-align: center;
    align-content: center;
    margin-top: 0.8rem;
  `,
  QuesNumber: styled.a`
    font-size: 2rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.mainColor};
    cursor: default;
  `,
  BtnLine: styled.div`
    width: 53rem;
    height: 7rem;
    background-color: white;
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 1rem;
  `,
  GrayBtn: styled.button`
    height: 4rem;
    padding-inline: 1.5rem;
    border-radius: 0.5rem;
    font-size: 1.5rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.gray60};
    background-color: ${({ theme }) => theme.colors.gray05};
    border: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    margin-right: 2rem;
  `,
  NextStepBtn: styled.button`
    width: 13rem;
    height: 4rem;
    border-radius: 0.5rem;
    margin-left: auto;
    font-size: 1.5rem;
    font-weight: bold;
    color: white;
    background-color: ${({ $available, theme }) => ($available ? theme.colors.mainColor : theme.colors.gray30)};
  `,
  NumLabelContainer: styled.div`
    width: 100%;
    height: 4rem;
    padding: 0 0.5rem 0 0.5rem;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  `,
  SettingLine: styled.div`
    padding: 0 1rem 0 1rem;
    height: 5rem;
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
  `,
  AutoGrading: styled.button`
    width: 10rem;
    font-size: 1.5rem;
    font-weight: bold;
    color: ${({ $isAuto, theme }) => ($isAuto ? theme.colors.gray : theme.colors.unselected)};
    margin-left: auto;
  `,
  DetailBtn: styled.button`
    flex: 1;
    height: 4rem;
    border-radius: 0.4rem;
    margin: 0 0.5rem 0 0.5rem;
    border: solid
      ${({ $isSelected, theme }) =>
        $isSelected ? `0.1rem ${theme.colors.mainColor}` : `0.1rem ${theme.colors.gray20}`};
    font-size: 1.6rem;
    font-weight: ${({ $isSelected }) => ($isSelected ? 600 : 400)};
    background-color: white;
    color: ${({ $isSelected, theme }) => ($isSelected ? theme.colors.mainColor : theme.colors.gray20)};
  `,
};
