import { useEffect, useState } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";

import PreviewPaper from "./PreviewPaper";

import useGetLogo from "../../../../../../libs/apis/Teacher/MyPage/useGetLogo";
import usePostCreateQuestionPaper from "../../../../../../libs/apis/Teacher/QuestionPaper/postCreateQuestionPaper";
import generatePapar from "./GeneratePaper";
import TemplateContainer from "../../../../../(modules)/TemplateContainer";

const ThirdStep = ({
  closeModal,
  selectedQuestions,
  selectedConcepts,
  title,
  setTitle,
  makerName,
  setMakerName,
  paperGrade,
  setCreateStep,
  school,
  grade,
  semester,
  questionTag,
  level,
  sortOption,
  addBlank,
  setAddBlank,
  isOnlyConcept,
}) => {
  const { logoUrl, teacherName } = useGetLogo();
  const { postCreateQuestionPaper } = usePostCreateQuestionPaper();
  const [selectedColor, setSelectedColor] = useState("#00E000");
  const [tamplateNum, setTamplateNum] = useState(1);

  const [minChapterId, setMinChapterId] = useState(null);
  const [maxChapterId, setMaxChapterId] = useState(null);
  const [conceptAtFront, setConceptAtFront] = useState(true);
  useEffect(() => {
    if (sortOption !== `default`) setConceptAtFront(true);
  }, [sortOption]);
  const [showChapterName, setShowChapterName] = useState(false);
  const [lineUpFourDiv, setLineUpFourDiv] = useState(true);

  useEffect(() => {
    if (selectedQuestions.length > 0) {
      const tempQues = [...selectedQuestions];
      tempQues.sort((a, b) => a.chapterId - b.chapterId);
      setMinChapterId({ id: tempQues[0].chapterId, description: tempQues[0].chapterDescription });
      setMaxChapterId({
        id: tempQues[tempQues.length - 1].chapterId,
        description: tempQues[tempQues.length - 1].chapterDescription,
      });
    }
    if (isOnlyConcept && selectedConcepts.length > 0) {
      setMinChapterId({ id: selectedConcepts[0].chapterId });
      setMaxChapterId({ id: selectedConcepts[selectedConcepts.length - 1].chapterId });
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedConcepts]);
  useEffect(() => {
    if (makerName === "" && teacherName !== "") {
      setMakerName(teacherName);
    } // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacherName]);

  const onCreateClicked = async () => {
    const pdfBlob = await generatePapar(
      selectedQuestions,
      selectedConcepts,
      minChapterId,
      maxChapterId,
      title,
      makerName,
      paperGrade,
      addBlank,
      logoUrl,
      isOnlyConcept,
      selectedColor,
      lineUpFourDiv,
      conceptAtFront,
      showChapterName
    );
    const numToEng = ["FIRST", "SECOND", "THIRD", "FOURTH", "FIFTH", "SIXTH"];
    const koToEng = { 물리: "PHYSICS", 화학: "CHEMISTRY", 생명: "BIOLOGY", 지구: "EARTH_SCIENCE" };
    let sem = "FIRST1";
    let sub = "SCIENCE";
    if (isNaN(grade)) {
      sub = koToEng[grade];
      sem = `${numToEng[semester - 1]}1`;
    } else {
      sub = "SCIENCE";
      sem = `${numToEng[grade - 1]}${semester}`;
    }
    let today = new Date();
    let formattedDate = `${("0" + today.getHours()).slice(-2)}:${("0" + today.getMinutes()).slice(-2)}`;

    let titleText =
      title !== ""
        ? `${title}`
        : !isOnlyConcept
        ? `${paperGrade + "  " + formattedDate}`
        : addBlank
        ? `${paperGrade + "  개념(빈칸)  " + formattedDate}`
        : `${paperGrade + "  개념  " + formattedDate}`;
    await postCreateQuestionPaper(
      school,
      sem,
      sub,
      level,
      titleText,
      makerName,
      questionTag,
      selectedQuestions,
      pdfBlob,
      minChapterId,
      maxChapterId,
      tamplateNum,
      selectedColor
    );
    closeModal();
  };

  const RenderSettings = () => {
    return (
      <SET.SettingSection>
        <SET.PropLine>
          <SET.PropContainer>
            <SET.PropLabel>학습지 명</SET.PropLabel>
            <SET.InputBox
              value={title}
              onChange={(e) => {
                if (e.target.value.length < 30) setTitle(e.target.value);
              }}
              maxLength={35}
              placeholder="학습지 제목을 입력하세요"
            />
          </SET.PropContainer>
          <SET.PropContainer>
            <SET.PropLabel>출제자</SET.PropLabel>
            <SET.InputBox
              value={makerName}
              onChange={(e) => {
                setMakerName(e.target.value);
              }}
              placeholder="출제 선생님 이름을 입력하세요"
            />
          </SET.PropContainer>
        </SET.PropLine>
        <SET.PropLine>
          <SET.PropContainer>
            <SET.PropLabel>학년</SET.PropLabel>
            <SELECT.DropDown>
              <SELECT.DropdownLabel>{paperGrade}</SELECT.DropdownLabel>
            </SELECT.DropDown>
          </SET.PropContainer>
          {isOnlyConcept ? (
            <SET.PropContainer>
              <SET.PropLabel>빈칸 뚫기</SET.PropLabel>
              <SET.BtnLine>
                <SET.RadioLabel
                  onClick={() => {
                    setAddBlank(true);
                  }}
                >
                  <SET.RadioBtn $selected={addBlank}>{addBlank && <FontAwesomeIcon icon={faCircle} />}</SET.RadioBtn>
                  빈칸 O
                </SET.RadioLabel>
                <SET.RadioLabel
                  onClick={() => {
                    setAddBlank(false);
                  }}
                >
                  <SET.RadioBtn $selected={!addBlank}>{!addBlank && <FontAwesomeIcon icon={faCircle} />}</SET.RadioBtn>
                  빈칸 X
                </SET.RadioLabel>
              </SET.BtnLine>
            </SET.PropContainer>
          ) : (
            <SET.PropContainer>
              <SET.PropLabel>개념 배치</SET.PropLabel>
              <SET.BtnLine>
                <SET.RadioLabel
                  onClick={() => {
                    setConceptAtFront(true);
                  }}
                >
                  <SET.RadioBtn $selected={conceptAtFront}>
                    {conceptAtFront && <FontAwesomeIcon icon={faCircle} />}
                  </SET.RadioBtn>
                  학습지 맨 앞
                </SET.RadioLabel>
                <SET.RadioLabel
                  onClick={() => {
                    setConceptAtFront(false);
                  }}
                >
                  <SET.RadioBtn $selected={!conceptAtFront}>
                    {!conceptAtFront && <FontAwesomeIcon icon={faCircle} />}
                  </SET.RadioBtn>
                  연관 문제 앞
                </SET.RadioLabel>
              </SET.BtnLine>
            </SET.PropContainer>
          )}
        </SET.PropLine>
        <SET.PropLine>
          {isOnlyConcept || (
            <SET.PropContainer>
              <SET.PropLabel>단원 이름 출력</SET.PropLabel>
              <SET.BtnLine>
                <SET.RadioLabel
                  onClick={() => {
                    setShowChapterName(true);
                  }}
                >
                  <SET.RadioBtn $selected={showChapterName}>
                    {showChapterName && <FontAwesomeIcon icon={faCircle} />}
                  </SET.RadioBtn>
                  출력함
                </SET.RadioLabel>
                {sortOption === `default` && (
                  <SET.RadioLabel
                    onClick={() => {
                      setShowChapterName(false);
                    }}
                  >
                    <SET.RadioBtn $selected={!showChapterName}>
                      {!showChapterName && <FontAwesomeIcon icon={faCircle} />}
                    </SET.RadioBtn>
                    출력하지 않음
                  </SET.RadioLabel>
                )}
              </SET.BtnLine>
            </SET.PropContainer>
          )}
          <SET.PropContainer>
            <SET.PropLabel>문제 배치</SET.PropLabel>
            <SET.BtnLine>
              <SET.RadioLabel
                onClick={() => {
                  setLineUpFourDiv(true);
                }}
              >
                <SET.RadioBtn $selected={lineUpFourDiv}>
                  {lineUpFourDiv && <FontAwesomeIcon icon={faCircle} />}
                </SET.RadioBtn>
                4분할
              </SET.RadioLabel>
              <SET.RadioLabel
                onClick={() => {
                  setLineUpFourDiv(false);
                }}
              >
                <SET.RadioBtn $selected={!lineUpFourDiv}>
                  {!lineUpFourDiv && <FontAwesomeIcon icon={faCircle} />}
                </SET.RadioBtn>
                자동
              </SET.RadioLabel>
            </SET.BtnLine>
          </SET.PropContainer>
        </SET.PropLine>
        <TemplateContainer
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          templateNum={tamplateNum}
          setTemplateNum={setTamplateNum}
        />
      </SET.SettingSection>
    );
  };
  const RenderPreview = () => {
    return (
      <PV.PaperSection>
        <PV.TitleLine>
          <PV.Title>학습지 미리보기</PV.Title>
          <PV.SubTitle>미리보기 화면은 실제 학습지와 약간 차이가 있습니다.</PV.SubTitle>
        </PV.TitleLine>
        <PreviewPaper
          selectedQuestions={selectedQuestions}
          selectedConcepts={selectedConcepts}
          tamplateNum={tamplateNum}
          colorTheme={selectedColor}
          title={title}
          makerName={makerName}
          paperGrade={paperGrade}
          showChapterName={showChapterName}
          lineUpFourDiv={lineUpFourDiv}
          isOnlyConcept={isOnlyConcept}
          addBlank={addBlank}
        />
        <PV.SummaryBox>
          {isOnlyConcept ? (
            <PV.QuesNumSummary>
              학습지 개념 수 <PV.EmpathizeLetter>{selectedConcepts.length}</PV.EmpathizeLetter>개
            </PV.QuesNumSummary>
          ) : (
            <PV.QuesNumSummary>
              학습지 문제 수 <PV.EmpathizeLetter>{selectedQuestions.length}</PV.EmpathizeLetter>개
            </PV.QuesNumSummary>
          )}
        </PV.SummaryBox>
        <PV.ButtonBox>
          <PV.PrevStepBtn
            onClick={() => {
              if (isOnlyConcept) {
                setCreateStep(1);
                setTitle("");
              } else setCreateStep(2);
            }}
          >
            이전
          </PV.PrevStepBtn>
          <PV.MakeBtn disabled={teacherName === ""} onClick={onCreateClicked}>
            학습지 생성
          </PV.MakeBtn>
        </PV.ButtonBox>
      </PV.PaperSection>
    );
  };
  return (
    <Step3.Wrapper>
      {RenderSettings()}
      {RenderPreview()}
    </Step3.Wrapper>
  );
};

export default ThirdStep;

const Step3 = {
  Wrapper: styled.div`
    padding-top: 1rem;
    padding-inline: 1.5rem;
    display: flex;
    flex-direction: row;
  `,
};
const SET = {
  SettingSection: styled.div`
    background-color: white;
    width: 70rem;
    height: 74rem;
    margin-right: 2rem;
    border-radius: 1rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.background};
    overflow: hidden;
    padding: 1.5rem;
    padding-top: 2.5rem;
    padding-right: 0rem;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    &:hover {
      overflow-y: auto;
    }
    &::-webkit-scrollbar {
      width: 0rem; /* 세로 스크롤바의 너비 */
    }
  `,
  PropLine: styled.div`
    height: 8rem;
    width: 66rem;
    margin-bottom: 3rem;
    margin-left: 1rem;
    display: flex;
    flex-direction: row;
  `,
  PropContainer: styled.div`
    width: 30rem;
    margin-right: 3rem;
  `,
  PropLabel: styled.div`
    height: 2rem;
    font-size: 1.75rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  `,
  InputBox: styled.input`
    width: 30rem;
    height: 5rem;
    border-radius: 0.8rem;
    border: 0.05rem solid ${({ theme }) => theme.colors.gray30};
    padding: 1rem;
    font-size: 1.75rem;
  `,
  BtnLine: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
  `,
  RadioBtn: styled.div`
    width: 2rem;
    height: 2rem;
    border: 0.2rem solid ${({ $selected, theme }) => ($selected ? theme.colors.mainColor : `black`)};
    color: ${({ $selected, theme }) => ($selected ? theme.colors.mainColor : `black`)};
    border-radius: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    margin-right: 0.5rem;
  `,
  RadioLabel: styled.div`
    height: 5rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 1.5rem;
    font-weight: 600;
    margin-right: 3rem;
    cursor: pointer;
  `,
  TemplateContainer: styled.div`
    height: auto;
    width: 67rem;
    border-radius: 2rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    padding-inline: 2.5rem;
    padding-top: 3.5rem;
    padding-bottom: 1.5rem;
  `,
  TampLabel: styled.div`
    height: 4rem;
    font-size: 1.8rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  `,
  TampDescription: styled.div`
    height: 3rem;
    color: ${({ theme }) => theme.colors.gray45};
    font-size: 1.25rem;
    font-weight: 600;
  `,
  TamplateShowWindow: styled.div`
    height: 31rem;
    overflow: hidden;
    &:hover {
      overflow-x: scroll;
    }
    &::-webkit-scrollbar {
      height: 0.5rem; /* 세로 스크롤바의 너비 */
    }
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.gray40}; /* 핸들의 배경 색상 */
      border-radius: 1rem; /* 핸들의 모서리 둥글게 */
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor}; /* 호버 시 핸들의 배경 색상 */
    }
  `,
  TamplatesContainer: styled.div`
    width: max-content;
    display: flex;
    flex-direction: row;
  `,
  TemporaryImage: styled.div`
    width: 21rem;
    height: 29.7rem;
    background-color: white;
    margin-right: 1.5rem;
    border: solid
      ${({ $selected, theme }) => ($selected ? `0.2rem ${theme.colors.mainColor}` : `0.1rem ${theme.colors.gray15}`)};
    cursor: pointer;
    &:last-child {
      margin-right: 0rem;
    }
  `,
  TamplateImage: styled.img`
    width: 21rem;
    height: 29.7rem;
    margin-right: 1.5rem;
    border: solid
      ${({ $selected, theme }) => ($selected ? `0.2rem ${theme.colors.mainColor}` : `0.1rem ${theme.colors.gray15}`)};
    cursor: pointer;
    &:last-child {
      margin-right: 0rem;
    }
  `,
  ColorBtnContainer: styled.div`
    display: flex;
    flex-direction: row;
    margin-bottom: 2rem;
  `,
  ColorSelectBtn: styled.div`
    background-color: ${({ $color }) => $color};
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.4rem;
    width: 4rem;
    height: 4rem;
    margin-right: 1.5rem;
    border-radius: 100rem;
    cursor: pointer;
  `,
};
const SELECT = {
  DropDown: styled.div`
    width: 10rem;
    height: 5rem;
    display: in;
    flex-direction: column;
    align-items: center;
  `,
  DropdownLabel: styled.div`
    background-color: white;
    border-radius: 0.8rem;
    border: 0.05rem solid ${({ theme }) => theme.colors.gray30};
    height: 5rem;
    width: 10rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    color: black;
    font-size: 1.75rem;
  `,
  DropdownContainor: styled.div`
    position: relative;
    height: 25rem;
    margin-top: 0.5rem;
    border-radius: 0.8rem;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.2);
    width: 10rem;
    overflow-y: auto;
    &::-webkit-scrollbar {
      width: 0rem; /* 세로 스크롤바의 너비 */
    }

    /* 스크롤바 트랙(배경) 스타일 */
    &::-webkit-scrollbar-track {
      //background: #f1f1f1; /* 트랙의 배경 색상 */
      //border-radius: 1rem; /* 트랙의 모서리 둥글게 */
    }

    /* 스크롤바 핸들(움직이는 부분) 스타일 */
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected}; /* 핸들의 배경 색상 */
      //border-radius: 1rem; /* 핸들의 모서리 둥글게 */
    }

    /* 스크롤바 핸들에 마우스 호버시 스타일 */
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor}; /* 호버 시 핸들의 배경 색상 */
    }
  `,
  DropdownOption: styled.button`
    width: 9rem;
    height: 2.8rem;
    font-size: 1.75rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray50};
    cursor: pointer;
    background-color: white;
    border-radius: 0.8rem;
    border: 0.05rem solid ${({ theme }) => theme.colors.gray30};
    margin-top: 0.5rem;

    &:hover {
      color: black;
      width: 10rem;
      height: 3rem;
    }
  `,
};

const PV = {
  PaperSection: styled.div`
    background-color: white;
    width: 60rem;
    height: 74rem;
    border-radius: 1rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.background};
    overflow: hidden;
    padding: 1.5rem;
    padding-top: 2.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  `,
  TitleLine: styled.div`
    width: 57rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 1.5rem;
  `,
  Title: styled.div`
    font-size: 1.75rem;
    font-weight: 600;
  `,
  SubTitle: styled.div`
    margin-left: 1rem;
    font-weight: 600;
    font-size: 1.4rem;
    color: ${({ theme }) => theme.colors.gray60};
  `,
  SummaryBox: styled.div`
    display: flex;
    width: 60rem;
    margin-top: auto;
    background-color: ${({ theme }) => theme.colors.gray05};
    align-items: center;
    justify-content: center;
  `,
  QuesNumSummary: styled.div`
    height: 8rem;
    display: flex;
    align-items: center;
    font-size: 2.2rem;
    font-weight: 600;
  `,
  EmpathizeLetter: styled.p`
    margin-left: 0.6rem;
    font-size: 2.2rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.mainColor};
  `,
  ButtonBox: styled.div`
    display: flex;
    flex-direction: row;
    width: 60rem;
    padding-top: 1.5rem;
    padding-inline: 2.5rem;
  `,
  PrevStepBtn: styled.button`
    width: 12rem;
    height: 5rem;
    border-radius: 1rem;
    font-size: 1.75rem;
    font-weight: bold;
    background-color: ${({ theme }) => theme.colors.gray05};
    border: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    &:hover {
      background-color: ${({ theme }) => theme.colors.softWarning};
      color: ${({ theme }) => theme.colors.warning};
      border: 0.1rem solid ${({ theme }) => theme.colors.warning};
    }
  `,
  MakeBtn: styled.button`
    width: 15rem;
    height: 5rem;
    margin-left: auto;
    border-radius: 1rem;
    font-size: 1.75rem;
    font-weight: bold;
    color: white;
    background-color: ${({ theme }) => theme.colors.mainColor};
    &:disabled {
      background-color: ${({ theme }) => theme.colors.gray30};
      cursor: default;
    }
  `,
};
