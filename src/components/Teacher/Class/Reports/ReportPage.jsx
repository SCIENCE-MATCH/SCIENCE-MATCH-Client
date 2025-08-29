import { useEffect, useState } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DatePicker from "react-datepicker";
import {
  faArrowRotateLeft,
  faCheck,
  faCircleMinus,
  faCirclePlus,
  faCloudArrowDown,
  faEllipsisVertical,
  faFileArrowDown,
  faFilePdf,
  faSearch,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { ko } from "date-fns/locale/ko";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import JSZip from "jszip";
import nanum_font from "../../../../style/fonts/nanum/Nanum_Base64";
import PDFViewer from "../../PrepareClass/QuestionPaper/PreviewPdf";

import usePostCreateReport from "../../../../libs/apis/Teacher/Report/postCreateReport";
import useGetReports from "../../../../libs/apis/Teacher/Report/useGetReports";
import useDeleteReport from "../../../../libs/apis/Teacher/Report/deleteReport";
import ReportModal from "./ReportModal";

const ReportPage = ({ studentInfo }) => {
  const { postCreateReport } = usePostCreateReport();
  const { getReports, receivedReports } = useGetReports();
  const { deleteReport } = useDeleteReport();

  const modifyDateToStartOfDay = (date) => new Date(new Date(date).setHours(0, 0, 0, 0));
  const modifyDateToEndOfDay = (date) => new Date(new Date(date).setHours(23, 59, 59, 999));

  const today = new Date();
  const [dateFrom, setDateFrom] = useState(modifyDateToStartOfDay(new Date(new Date().setMonth(today.getMonth() - 1))));
  const [dateTo, setDateTo] = useState(modifyDateToEndOfDay(today));

  const [isCreating, setIsCreating] = useState(false);
  const [isFilterModalOn, setIsFilterModalOn] = useState(false);

  const setTimeByParam = (option) => {
    const targetDate = new Date();
    switch (option) {
      case "oneYear":
        targetDate.setFullYear(today.getFullYear() - 1);
        break;
      case "oneMonth":
        targetDate.setMonth(today.getMonth() - 1);
        break;
      case "oneWeek":
        targetDate.setDate(today.getDate() - 7);
        break;
      case "oneDay":
        targetDate.setDate(today.getDate() - 1);
        break;
      default:
        break;
    }
    setDateFrom(modifyDateToStartOfDay(targetDate));
    setDateTo(modifyDateToEndOfDay(today));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = String(date.getFullYear()).slice(-2); // 마지막 두 자리
    const month = String(date.getMonth() + 1).padStart(2, "0"); // 두 자리 월
    const day = String(date.getDate()).padStart(2, "0"); // 두 자리 일
    return `${year}.${month}.${day}`;
  };
  const cutLongText = (text, cutLength) => {
    if (text?.length > cutLength) return text.slice(0, cutLength) + "...";
    else return text;
  };

  //보고서 목록 부분
  const [reports, setReports] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [ReportsToRender, setReportsToRender] = useState([]);
  const [previewReport, setPreviewReport] = useState(null);
  const [selectedReportIds, setSelectedReportIds] = useState([]);

  const [lookMoreIndex, setLookMoreIndex] = useState(-1);
  const onLookMore = (index) => {
    if (lookMoreIndex == index) setLookMoreIndex(-1);
    else setLookMoreIndex(index);
  };

  useEffect(() => {
    if (receivedReports === null) return;
    setReports(
      [...receivedReports].filter((report) => {
        const [startStr, endStr] = report.period.split("~").map((s) => s.trim().replace(/\./g, "-"));
        const periodStart = new Date(startStr);
        const periodEnd = new Date(endStr);

        return report.studentId === studentInfo.id && periodEnd >= dateFrom && periodStart <= dateTo;
      })
    );
  }, [receivedReports, studentInfo, dateFrom, dateTo]);

  useEffect(() => {
    if (searchName === "") {
      setReportsToRender(reports);
    } else {
      const filteredReports = reports.filter((Report) => Report.title.toLowerCase().includes(searchName.toLowerCase()));
      setReportsToRender(filteredReports);
    }
  }, [searchName, reports]);

  const selectReport = (id) => {
    setReports(reports.map((report) => (report.id === id ? { ...report, selected: !report.selected } : report)));

    let tempArr = [...selectedReportIds];
    const index = tempArr.indexOf(id);

    if (index === -1) tempArr.push(id);
    else tempArr.splice(index, 1);

    setSelectedReportIds(tempArr);
  };

  const handleBatchDownload = async () => {
    const selectedReports = reports.filter((r) => r.selected);
    if (selectedReports.length === 0) return;

    if (selectedReports.length === 1) {
      // 단일 다운로드
      const res = await fetch(selectedReports[0].pdf);
      const blob = await res.blob();
      saveAs(blob, `${selectedReports[0].title}.pdf`);
    } else {
      // zip으로 묶어서 다운로드
      const zip = new JSZip();
      const nameCount = {}; //: Record<string, number>
      await Promise.all(
        selectedReports.map(async (report) => {
          const res = await fetch(report.pdf);
          const blob = await res.blob();

          let baseName = report.title;
          if (nameCount[baseName] != null) {
            nameCount[baseName]++;
            baseName = `${baseName} (${nameCount[baseName]})`;
          } else {
            nameCount[baseName] = 0;
          }
          zip.file(`${baseName}.pdf`, blob);
        })
      );
      const zipBlob = await zip.generateAsync({ type: "blob" });
      saveAs(zipBlob, `${selectedReports[0].title} 외 ${selectedReports.length - 1}개의 보고서.zip`);
    }
  };

  const deselectAll = () => {
    let tempReports = [...reports].map((report) => ({ ...report, selected: false }));
    console.log(tempReports);
    setReports(tempReports);
    setSelectedReportIds([]);
  };

  const testPdf = async () => {
    const addTextWithStyle = (pdf, text, x, y, font, weight, size, color) => {
      pdf.setFont(font, weight);
      pdf.setFontSize(size);
      pdf.setTextColor(color);
      pdf.text(text, x, y);
    };

    const pdf = new jsPDF();
    pdf.addFileToVFS("NanumGothic.ttf", nanum_font.normal);
    pdf.addFont("NanumGothic.ttf", "nanum", "normal");
    pdf.addFileToVFS("NanumGothicBold.ttf", nanum_font.bold);
    pdf.addFont("NanumGothicBold.ttf", "nanumBold", "bold");
    pdf.addFileToVFS("NanumGothicExtraBold.ttf", nanum_font.extraBold);
    pdf.addFont("NanumGothicExtraBold.ttf", "nanumExtra", "extraBold");
    let textPosY = 20;
    addTextWithStyle(pdf, "보고서 예시", 10, textPosY, "nanumExtra", "extraBold", 16, "black");

    await postCreateReport(`테스트용 보고서(${reports.length + 1})`, pdf.output("blob"), 2, "2025.07.01", "2025.07.12");
  };

  const attributes = ["선택", "학생 이름", "보고서명", "생성일", "다운로드", "미리보기", "더보기"];
  const widths = [8, 10, 55, 13, 10, 10, 5];
  return (
    <LD.Wrapper>
      {isCreating && <ReportModal />}
      {previewReport && <PDFViewer closeModal={() => setPreviewReport(null)} paper={previewReport} />}
      {isFilterModalOn && (
        <DATEFILTER.Modal>
          <DATEFILTER.Title>검색 조건</DATEFILTER.Title>
          <DATEFILTER.FilterLine>
            <DATEFILTER.Label>학습지 생성 기간</DATEFILTER.Label>
            <DATEFILTER.DateInput
              selected={dateFrom}
              onChange={(date) => {
                setDateFrom(modifyDateToStartOfDay(date));
                if (date > dateTo) setDateTo(modifyDateToEndOfDay(date));
              }}
              dateFormat="yyyy/MM/dd"
              placeholderText="Select a date"
              locale={ko} // locale 설정
            />
            ~
            <DATEFILTER.DateInput
              selected={dateTo}
              onChange={(date) => {
                setDateTo(modifyDateToEndOfDay(date));
                if (date < dateFrom) setDateFrom(modifyDateToStartOfDay(date));
              }}
              dateFormat="yyyy/MM/dd"
              placeholderText="Select a date"
              locale={ko} // locale 설정
            />
          </DATEFILTER.FilterLine>
          <DATEFILTER.FilterLine>
            <DATEFILTER.Label>빠른 선택</DATEFILTER.Label>
            <DATEFILTER.ButtonContainer>
              <DATEFILTER.CategoryBtn onClick={() => setTimeByParam("oneYear")}>1년</DATEFILTER.CategoryBtn>
              <DATEFILTER.CategoryBtn onClick={() => setTimeByParam("oneMonth")}>1달</DATEFILTER.CategoryBtn>
              <DATEFILTER.CategoryBtn onClick={() => setTimeByParam("oneWeek")}>1주</DATEFILTER.CategoryBtn>
              <DATEFILTER.CategoryBtn onClick={() => setTimeByParam("oneDay")}>오늘</DATEFILTER.CategoryBtn>
            </DATEFILTER.ButtonContainer>
          </DATEFILTER.FilterLine>
          <DATEFILTER.SetContainer>
            <DATEFILTER.CloseBtn onClick={() => setIsFilterModalOn(false)}>닫기</DATEFILTER.CloseBtn>
            <DATEFILTER.ResetBtn onClick={() => setTimeByParam("oneMonth")}>
              <FontAwesomeIcon icon={faArrowRotateLeft} />
              {` 전체 초기화`}
            </DATEFILTER.ResetBtn>
          </DATEFILTER.SetContainer>
        </DATEFILTER.Modal>
      )}
      <LD.DateContainer>
        <LD.EmptyDiv />
        <LD.Title>
          요약 대상 기간 : {formatDate(dateFrom)} ~ {formatDate(dateTo)}
        </LD.Title>
        <LD.FilterBtn onClick={() => setIsFilterModalOn((prev) => !prev)}>
          <FontAwesomeIcon icon={faSliders} /> 기간 선택
        </LD.FilterBtn>
      </LD.DateContainer>
      <LD.ManageSection>
        <MQP.FilterLine>
          {studentInfo.name} 학생 보고서 목록
          <MQP.SearchBox>
            <MQP.SearchIcon>
              <FontAwesomeIcon icon={faSearch} />
            </MQP.SearchIcon>
            <MQP.SearchInput
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="보고서 검색"
            />
            <MQP.XBtn onClick={() => setSearchName("")}>
              <FontAwesomeIcon icon={faXmark} />
            </MQP.XBtn>
          </MQP.SearchBox>
          <MQP.CreateBtn
            onClick={async () => {
              setIsCreating(true);
              // await testPdf();
              // await getReports();
            }}
          >
            <FontAwesomeIcon icon={faCirclePlus} /> 보고서 만들기
          </MQP.CreateBtn>
        </MQP.FilterLine>
        <MQP.ListHeader>
          {attributes.map((att, index) => (
            <MQP.AttributeBox key={index} $width={widths[index]} $isTitle={att === "보고서명"}>
              {att}
            </MQP.AttributeBox>
          ))}
        </MQP.ListHeader>
        <MQP.ListContainer $shorten={selectedReportIds.length > 0}>
          {receivedReports === null ? (
            <MQP.QuestionReportLine>
              <MQP.CellBox $width={widths[2]} $isTitle={true}>
                조회중 입니다...
              </MQP.CellBox>
            </MQP.QuestionReportLine>
          ) : ReportsToRender.length === 0 ? (
            <MQP.QuestionReportLine>
              <MQP.CellBox $width={widths[2]} $isTitle={true}>
                조회된 보고서가 없습니다.
              </MQP.CellBox>
            </MQP.QuestionReportLine>
          ) : (
            ReportsToRender.map((report, index) => (
              <MQP.QuestionReportLine key={index}>
                <MQP.CellBox
                  $width={widths[0]}
                  style={{ height: `6rem`, cursor: `pointer` }}
                  onClick={() => selectReport(report.id)}
                >
                  <MQP.CheckBox $isChecked={report.selected}>
                    <FontAwesomeIcon icon={faCheck} />
                  </MQP.CheckBox>
                </MQP.CellBox>
                <MQP.CellBox $width={widths[1]}>{report.studentName}</MQP.CellBox>
                <MQP.CellBox $width={widths[2]} $isTitle={true}>
                  <MQP.ReportTitleLine>{cutLongText(report.title, 23)}</MQP.ReportTitleLine>
                  <MQP.DescriptionText>{report.period}</MQP.DescriptionText>
                </MQP.CellBox>
                <MQP.CellBox $width={widths[3]}>{formatDate(report.createdAt)}</MQP.CellBox>
                <MQP.CellBox $width={widths[4]}>
                  <MQP.InnerBtn
                    $width={4}
                    onClick={async () => {
                      const res = await fetch(report.pdf);
                      const blob = await res.blob();
                      saveAs(blob, report.title + ".pdf");
                    }}
                  >
                    <FontAwesomeIcon icon={faFileArrowDown} />
                  </MQP.InnerBtn>
                </MQP.CellBox>
                <MQP.CellBox $width={widths[5]}>
                  <MQP.InnerBtn $width={4} onClick={() => setPreviewReport(report)}>
                    <FontAwesomeIcon icon={faFilePdf} />
                  </MQP.InnerBtn>
                </MQP.CellBox>
                <MQP.CellBox $width={widths[6]}>
                  <MQP.MoreInfoBtn onClick={() => onLookMore(index)}>
                    <FontAwesomeIcon icon={faEllipsisVertical} />
                  </MQP.MoreInfoBtn>
                  {index == lookMoreIndex && (
                    <MQP.MoreInfo>
                      <MQP.MoreBtn
                        onClick={async () => {
                          await deleteReport([report.id]);
                          setReports((prev) => prev.filter((r) => r.id !== report.id));
                        }}
                      >
                        삭제
                      </MQP.MoreBtn>
                    </MQP.MoreInfo>
                  )}
                </MQP.CellBox>
              </MQP.QuestionReportLine>
            ))
          )}
        </MQP.ListContainer>
        {selectedReportIds.length > 0 && (
          <MQP.BottomLine>
            <MQP.BottomText>보고서 {selectedReportIds.length}개 선택됨</MQP.BottomText>

            <MQP.BatchActionBtn onClick={async () => await handleBatchDownload()}>
              <FontAwesomeIcon icon={faCloudArrowDown} />
              다운로드
            </MQP.BatchActionBtn>
            <MQP.BatchActionBtn
              onClick={async () => {
                await deleteReport(selectedReportIds); // API 호출
                await getReports();
              }}
            >
              <FontAwesomeIcon icon={faCircleMinus} />
              선택 삭제
            </MQP.BatchActionBtn>
            <MQP.DeselectBtn onClick={deselectAll}>
              <FontAwesomeIcon icon={faXmark} />
            </MQP.DeselectBtn>
          </MQP.BottomLine>
        )}
      </LD.ManageSection>
    </LD.Wrapper>
  );
};

export default ReportPage;

const LD = {
  Wrapper: styled.div`
    width: 113.5rem;
    height: 80rem;
    display: flex;
    flex-direction: column;
  `,
  ManageSection: styled.div`
    width: 113.5rem;
    background-color: white;
    display: flex;
    flex-direction: column;
    border-radius: 1rem;
    padding-top: 0.5rem;
    overflow: hidden;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
  `,
  FilterBtn: styled.button`
    width: 13rem;
    height: 4.5rem;
    border-radius: 0.6rem;
    border: 0.02rem solid ${({ theme }) => theme.colors.gray20};
    background-color: ${({ theme }) => theme.colors.gray10};
    color: ${({ theme }) => theme.colors.gray60};
    font-size: 1.5rem;
    font-weight: 700;
    margin-right: 3rem;
  `,
  DateContainer: styled.div`
    width: 113.5rem;
    height: 7rem;
    background-color: white;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    border-radius: 1rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
  `,
  EmptyDiv: styled.div`
    width: 13rem;
    height: 0.5rem;
    margin-left: 3rem;
  `,
  Title: styled.div`
    font-size: 1.8rem;
    font-weight: 600;
    margin-left: 3rem;
  `,
};

const MQP = {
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
  FilterLine: styled.div`
    height: 6rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-inline: 1.5rem;
    padding-left: 2.5rem;
    font-size: 2rem;
    font-weight: 700;
  `,
  FilterBtn: styled.button`
    width: 9rem;
    height: 4.5rem;
    border-radius: 0.6rem;
    border: 0.02rem solid ${({ theme }) => theme.colors.gray20};
    background-color: ${({ $isFiltering, theme }) => theme.colors.gray10};
    color: ${({ $isFiltering, theme }) => theme.colors.gray60};
    margin-left: 1rem;
    font-size: 1.5rem;
    font-weight: 700;
  `,
  SearchBox: styled.div`
    width: 25rem;
    height: 4.5rem;
    border-radius: 0.6rem;
    display: flex;
    flex-direction: row;
    font-size: 1.5rem;
    font-weight: 500;
    border: 0.1rem solid ${({ theme }) => theme.colors.gray30};
    overflow: hidden;
    margin-left: auto;
    margin-right: 1rem;
  `,
  SearchIcon: styled.div`
    width: 4.5rem;
    height: 4.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-top: -0.1rem;
    color: ${({ theme }) => theme.colors.gray50};
  `,
  SearchInput: styled.input`
    width: 18rem;
    height: 4.5rem;
    margin-top: -0.1rem;
    font-size: 1.5rem;
    font-weight: 500;
    border: none;
    outline: none;
  `,
  XBtn: styled.button`
    width: 4.5rem;
    height: 4.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-top: -0.1rem;
    color: ${({ theme }) => theme.colors.gray50};
  `,
  CreateBtn: styled.button`
    width: 15rem;
    height: 4.5rem;
    border-radius: 0.6rem;
    background-color: ${({ theme }) => theme.colors.mainColor};
    color: white;
    font-size: 1.5rem;
    font-weight: 700;
  `,

  /** 속성 */
  ListHeader: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 3rem;
    border-bottom: 0.04rem solid ${({ theme }) => theme.colors.gray20};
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
    height: ${({ $shorten }) => `${62 - ($shorten && 8)}rem`};
    overflow-y: hidden;
    &:hover {
      overflow-y: auto;
    }
    &::-webkit-scrollbar {
      width: 1rem;
    }
    /* 스크롤바 트랙(배경) 스타일 */
    &::-webkit-scrollbar-track {
      background: #f1f1f1;
      //border-radius: 1rem;
    }
    /* 스크롤바 핸들(움직이는 부분) 스타일 */
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected};
      //border-radius: 1rem; /* 핸들의 모서리 둥글게 */
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor};
    }
  `,
  QuestionReportLine: styled.article`
    height: 6rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    border-block: 0.005rem solid ${({ theme }) => theme.colors.gray10};
  `,
  CellBox: styled.div`
    width: ${({ $width }) => `${$width}rem`};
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
  ReportTitleLine: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    font-size: 1.5rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray80};
  `,
  AutoEvaluateBox: styled.div`
    width: 6rem;
    height: 2rem;
    border-radius: 0.6rem;
    background-color: ${({ theme }) => theme.colors.gray40};
    color: white;
    font-size: 1.2rem;
    font-weight: 400;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 1rem;
  `,
  DescriptionText: styled.span`
    color: ${({ theme }) => theme.colors.gray50};
    font-size: 1.4rem;
    font-weight: 600;
    margin-top: 0.5rem;
  `,
  TagBox: styled.div`
    width: 7rem;
    height: 3rem;
    border-radius: 0.6rem;
    background-color: ${({ $tag, theme }) =>
      $tag === "오답"
        ? theme.colors.warning
        : $tag === "모의고사"
        ? theme.colors.purple
        : $tag === "시중교재"
        ? theme.colors.mainColor
        : theme.colors.gray40};
    color: white;
    font-size: 1.5rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  AnswerLine: styled.div`
    margin-top: 1rem;
  `,
  AnswerLabel: styled.span`
    color: ${({ theme }) => theme.colors.subText};
    font-size: 1.4rem;
    font-weight: 600;
  `,
  AnswerText: styled.span`
    font-size: 1.4rem;
    font-weight: 600;
  `,
  InnerBtn: styled.button`
    width: ${({ $width }) => `${$width}rem`};
    height: 4rem;
    border-radius: 0.6rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    border: 0.02rem ${({ theme }) => theme.colors.gray20} solid;
    color: ${({ theme }) => theme.colors.gray60};
    font-size: 1.5rem;
    font-weight: 600;
  `,
  EvaluateBtn: styled.button`
    width: 10rem;
    height: 4rem;
    border-radius: 0.6rem;
    background-color: ${({ $graded, theme }) => ($graded ? theme.colors.gray00 : theme.colors.mainColor)};
    color: ${({ $graded }) => ($graded ? `black` : `white`)};
    border: solid ${({ $graded, theme }) => ($graded ? `0.1rem ${theme.colors.gray30}` : `0rem`)};
    font-size: 1.5rem;
    font-weight: 600;
    &:disabled {
      background-color: ${({ theme }) => theme.colors.gray05};
      border: 0.1rem ${({ theme }) => theme.colors.gray15} solid;
      color: ${({ theme }) => theme.colors.gray60};
      cursor: default;
    }
  `,
  OXbox: styled.div`
    font-size: 3rem;
    color: ${({ $isCorrect, theme }) => ($isCorrect ? theme.colors.mainColor : theme.colors.warning)};
  `,
  MoreInfoBtn: styled.button`
    width: 4rem;
    height: 4rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: ${({ $isTitle }) => ($isTitle ? `flex-start` : "center")};
    font-size: 1.5rem;
    font-weight: 600;
  `,
  MoreInfo: styled.div`
    position: sticky;
    padding: 0.5rem;
    background-color: white;
    border: 0.02rem ${({ theme }) => theme.colors.gray20} solid;
    border-radius: 0.6rem;
    z-index: 5; /* Ensure the dropdown is above other elements */
    box-shadow: 0rem 0rem 1rem rgba(0, 0, 0, 0.3);
    margin-right: 12rem;
    margin-top: -4.1rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  `,
  MoreBtn: styled.button`
    width: 9rem;
    height: 3rem;
    border-radius: 0.6rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    border: 0.02rem ${({ theme }) => theme.colors.gray20} solid;
    color: ${({ theme }) => theme.colors.gray60};
    font-size: 1.5rem;
    font-weight: 600;
  `,
  BottomLine: styled.div`
    width: 113.5rem;
    height: 7rem;
    margin-top: 1rem;
    background-color: ${({ theme }) => theme.colors.gray50};
    display: flex;
    align-items: center;
    flex-direction: row;
    padding-left: 3rem;
    padding-right: 2rem;
  `,
  BottomText: styled.div`
    font-size: 1.6rem;
    font-weight: 700;
    color: white;
    margin-right: auto;
  `,
  BatchActionBtn: styled.div`
    margin-left: 1rem;
    width: 8rem;
    height: 5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    cursor: pointer;
    font-size: 1.6rem;
    font-weight: 400;
    gap: 0.5rem;
  `,
  DeselectBtn: styled.button`
    width: 6rem;
    height: 6rem;
    margin-left: 1rem;
    font-size: 2rem;
    color: white;
    cursor: pointer;
  `,
};
const DATEFILTER = {
  Modal: styled.div`
    position: absolute;

    z-index: 5; /* Ensure the dropdown is above other elements */
    margin-left: 60.5rem;
    margin-top: 7rem;
    background: white;
    border: 0.02rem solid ${({ theme }) => theme.colors.brightGray};
    border-radius: 0.5rem;
    box-shadow: 0rem 1rem 2rem rgba(0, 0, 0, 0.3);
    width: 50rem;
    //height: 25rem;
  `,
  Title: styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50rem;
    height: 4rem;
    margin-top: 1rem;
    font-size: 1.75rem;
    font-weight: 600;
  `,
  FilterLine: styled.div`
    width: 50rem;
    height: 5.5rem;
    display: flex;
    align-items: center;
    font-size: 1.75rem;
    font-weight: 600;
  `,
  Label: styled.div`
    margin-left: 2rem;

    width: 15rem;
    font-size: 1.6rem;
    font-weight: 600;
  `,
  DateInput: styled(DatePicker)`
    width: 13rem;
    height: 4.5rem;
    border: 1px solid ${({ theme }) => theme.colors.unselected};
    border-radius: 0.25rem;
    padding: 0.5rem;
    box-sizing: border-box;
    font-size: 1.5rem;
    font-weight: 600;
    text-align: center;
    margin-inline: 1rem;
  `,
  ButtonContainer: styled.div`
    padding: 0.25rem;
    width: 34rem;
    display: flex;
    justify-content: space-between;
    padding-left: 1.25rem;
    padding-right: 2.5rem;
  `,
  CategoryBtn: styled.button`
    width: 6.5rem;
    height: 4rem;
    border-radius: 4rem;

    padding-inline: 1rem;
    box-shadow: 0 0 0
      ${({ $isSelected, theme }) =>
        $isSelected ? `0.2rem${theme.colors.mainColor} inset` : `0.1rem${theme.colors.unselected} inset`};
    background-color: ${({ $isSelected, theme }) => ($isSelected ? theme.colors.brightMain : `white`)};
    color: ${({ $isSelected, theme }) => ($isSelected ? theme.colors.mainColor : theme.colors.gray60)};
    font-size: 1.5rem;
    font-weight: 600;
  `,
  SetContainer: styled.div`
    height: 6rem;
    width: 50rem;
    display: flex;
    flex-direction: row;
    padding-block: 1rem;
    padding-inline: 1.5rem;
  `,
  CloseBtn: styled.button`
    font-size: 1.6rem;
    font-weight: 600;
    border-radius: 0.6rem;
    background-color: ${({ theme }) => theme.colors.gray10};
    color: ${({ theme }) => theme.colors.gray60};
    width: 10rem;
    height: 4rem;
  `,
  ResetBtn: styled.button`
    margin-left: auto;
    margin-right: 0.5rem;
    font-size: 1.6rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.gray40};
  `,
  SaveBtn: styled.button`
    margin-left: auto;
    margin-right: 0.5rem;
    font-size: 1.6rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.mainColor};
  `,
};
