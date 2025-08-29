import nanum_font from "../../../../../../style/fonts/nanum/Nanum_Base64";
import theme from "../../../../../../style/theme";
import jsPDF from "jspdf";

const generatePapar = async (
  selectedQuestions = [],
  selectedConcepts = [],
  minChapterId = { id: 0, description: "" },
  maxChapterId = { id: 0, description: "" },
  title = "",
  makerName = "아무개",
  paperGrade = "초3-1",
  addBlank = false,
  logoUrl = "",
  isOnlyConcept = false,
  selectedColor = "00E000",
  lineUpFourDiv = true,
  conceptAtFront = true,
  showChapterName = true,
  template = 1
) => {
  if (selectedQuestions.length === 0) {
    return { pdfBlob: null, sem: "", sub: "" };
  }

  const mergedArray = selectedConcepts.map((concept) => {
    const relatedQuestions = selectedQuestions
      .filter((question) => question.chapterId === concept.chapterId)
      .map((question) => ({ imageUrl: question.imageURL, chapterDescription: question.chapterDescription }));

    return {
      chapterId: concept.chapterId,
      conceptImgUrl: concept.image,
      conceptBlankUrl: concept.blankImage,
      questions: relatedQuestions,
    };
  });
  const loadImage = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = url;
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    });
  };
  const addTextWithStyle = (pdf, text, x, y, font, weight, size, color) => {
    pdf.setFont(font, weight);
    pdf.setFontSize(size);
    pdf.setTextColor(color);
    pdf.text(text, x, y);
  };
  const addPageNum = (pdf, pageNum) => {
    const pageNumText = `${pageNum}`;
    pdf.setFont("nanum", "normal");
    pdf.setFontSize(15);
    pdf.setTextColor(theme.colors.gray80);
    pdf.text(pageNumText, 105, 289, "center");
  };
  const pdf = new jsPDF();
  let today = new Date();
  let formattedDate = `${("0" + today.getHours()).slice(-2)}:${("0" + today.getMinutes()).slice(-2)}`;

  pdf.addFileToVFS("NanumGothic.ttf", nanum_font.normal);
  pdf.addFont("NanumGothic.ttf", "nanum", "normal");
  pdf.addFileToVFS("NanumGothicBold.ttf", nanum_font.bold);
  pdf.addFont("NanumGothicBold.ttf", "nanumBold", "bold");
  pdf.addFileToVFS("NanumGothicExtraBold.ttf", nanum_font.extraBold);
  pdf.addFont("NanumGothicExtraBold.ttf", "nanumExtra", "extraBold");

  let pageNum = 1;
  addPageNum(pdf, 1);

  let gradeText = `${paperGrade} `;
  let titleText =
    title !== ""
      ? `${title}`
      : !isOnlyConcept
      ? `${paperGrade + "  " + formattedDate}`
      : addBlank
      ? `${paperGrade + "  개념(빈칸)  " + formattedDate}`
      : `${paperGrade + "  개념  " + formattedDate}`;
  let textPosY = 20;
  addTextWithStyle(pdf, gradeText, 10, textPosY, "nanumExtra", "extraBold", 16, selectedColor);
  addTextWithStyle(pdf, titleText, 10 + pdf.getTextWidth(gradeText), textPosY, "nanumExtra", "extraBold", 16, "black");

  textPosY += 6;
  if (!isOnlyConcept) {
    let chapterScopeText = `${minChapterId.description} ~ ${maxChapterId.description}`;
    addTextWithStyle(pdf, chapterScopeText, 10, textPosY, "nanumBold", "bold", 10, theme.colors.gray60);
  }
  let logoWidth = 0;
  let logoHeight = 0;

  try {
    const img = await loadImage(logoUrl);
    let tempWidth = img.naturalWidth;
    let tempHeight = img.naturalHeight;
    if (tempWidth * 3 > tempHeight * 8) {
      logoHeight = (tempHeight * 40) / tempWidth;
      logoWidth = 40;
    } else {
      logoWidth = (tempWidth * 15) / tempHeight;
      logoHeight = 15;
    }
    pdf.addImage(
      `${logoUrl}?r=` + Math.floor(Math.random() * 100000),
      "JPEG",
      175 - logoWidth / 2,
      textPosY + 4 - logoHeight / 2,
      logoWidth,
      logoHeight
    );
  } catch (error) {
    console.error(error);
  }

  textPosY += 19;
  let dateAndMakerText = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, "0")}.${String(
    today.getDate()
  ).padStart(2, "0")} | ${isOnlyConcept ? `개념 ${selectedConcepts.length}개` : `${selectedQuestions.length} 문제`} | ${
    makerName === "" ? "" : `${makerName}선생님 | `
  }이름 ____________________`;
  addTextWithStyle(pdf, dateAndMakerText, 10, textPosY, "nanum", "normal", 9, theme.colors.gray70);

  pdf.setDrawColor(190, 190, 190);
  pdf.setLineWidth(0.1);
  textPosY += 10;
  pdf.line(5, textPosY, 205, textPosY);
  pdf.line(105, textPosY, 105, 282);

  let posX = 9;
  let posY = textPosY + 10;

  // 개념 및 문제 이미지 삽입 부분
  if (isOnlyConcept) {
    /** 개념만 삽입하기*/
    for (const [index, concept] of selectedConcepts.entries()) {
      try {
        const url = addBlank ? concept.blankImage : concept.image;
        const img = await loadImage(url);
        const imgWidth = img.naturalWidth;
        const imgHeight = img.naturalHeight;

        const imgurl = `${url}?r=` + Math.floor(Math.random() * 100000);
        const pdfImgWidth = 87;
        const pdfImgHeight = (pdfImgWidth * imgHeight) / imgWidth;

        if (posY + pdfImgHeight > 282) {
          if (posX < 20) {
            posX += 105;
            posY = textPosY + 10;
          } else {
            pdf.addPage();
            pageNum += 1;
            addPageNum(pdf, pageNum);
            addTextWithStyle(pdf, dateAndMakerText, 10, 15, "nanum", "normal", 9, theme.colors.gray70);
            pdf.line(5, 20, 205, 20);
            pdf.line(105, 20, 105, 282);
            textPosY = 20;
            posX = 9;
            posY = textPosY + 10;
          }
        }

        pdf.addImage(imgurl, "JPEG", posX, posY, pdfImgWidth, pdfImgHeight);
        if (lineUpFourDiv) posY = posY + pdfImgHeight + 10 < (posY + 282) / 2 ? (posY + 282) / 2 : 290;
        else posY += pdfImgHeight + 10;
      } catch (error) {
        console.error(error);
      }
    }
  } else {
    if (conceptAtFront) {
      /** 개념 전방 배치*/
      for (const [index, concept] of selectedConcepts.entries()) {
        try {
          const url = addBlank ? concept.blankImage : concept.image;
          const img = await loadImage(url);
          const imgWidth = img.naturalWidth;
          const imgHeight = img.naturalHeight;

          const imgurl = `${url}?r=` + Math.floor(Math.random() * 100000);
          const pdfImgWidth = 87;
          const pdfImgHeight = (pdfImgWidth * imgHeight) / imgWidth;

          if (posY + pdfImgHeight > 282) {
            if (posX < 20) {
              posX += 105;
              posY = textPosY + 10;
            } else {
              pdf.addPage();
              pageNum += 1;
              addPageNum(pdf, pageNum);
              addTextWithStyle(pdf, dateAndMakerText, 10, 15, "nanum", "normal", 9, theme.colors.gray70);
              pdf.line(5, 20, 205, 20);
              pdf.line(105, 20, 105, 282);
              textPosY = 20;
              posX = 9;
              posY = textPosY + 10;
            }
          }

          pdf.addImage(imgurl, "JPEG", posX, posY, pdfImgWidth, pdfImgHeight);

          if (lineUpFourDiv) posY = posY + pdfImgHeight + 10 < (posY + 282) / 2 ? (posY + 282) / 2 : 290;
          else posY += pdfImgHeight + 10;
        } catch (error) {
          console.error(error);
        }
      }
      /** 그 다음 문제 배치 */
      for (const [index, ques] of selectedQuestions.entries()) {
        try {
          const img = await loadImage(ques.imageURL); // imageURL을 imageUrl로 변경
          const imgWidth = img.naturalWidth;
          const imgHeight = img.naturalHeight;

          const imgurl = `${ques.imageURL}?r=` + Math.floor(Math.random() * 100000);
          const pdfImgWidth = 75;
          const pdfImgHeight = (pdfImgWidth * imgHeight) / imgWidth;

          if (posY + pdfImgHeight > 282) {
            if (posX < 20) {
              posX += 105;
              posY = textPosY + 10;
            } else {
              pdf.addPage();
              pageNum += 1;
              addPageNum(pdf, pageNum);
              addTextWithStyle(pdf, dateAndMakerText, 10, 15, "nanum", "normal", 9, theme.colors.gray70);
              pdf.line(5, 20, 205, 20);
              pdf.line(105, 20, 105, 282);
              textPosY = 20;
              posX = 9;
              posY = textPosY + 10;
            }
          }

          if (showChapterName) {
            const quesChapterText = `| ${ques.chapterDescription} |`;
            addTextWithStyle(pdf, quesChapterText, posX, posY, "nanum", "normal", 8, theme.colors.gray60);
            posY += 5;
          }
          const indexText = `${String(index + 1).padStart(2, "0")}`;
          addTextWithStyle(pdf, indexText, posX, posY + 5, "nanumExtra", "extraBold", "20", selectedColor);
          pdf.addImage(imgurl, "JPEG", posX + 11, posY, pdfImgWidth, pdfImgHeight);

          if (lineUpFourDiv) posY = posY + pdfImgHeight + 10 < (posY + 282) / 2 ? (posY + 282) / 2 : 290;
          else posY += pdfImgHeight + 10;
        } catch (error) {
          console.error(error);
        }
      }
    } else {
      /** 개념 해당 문제 앞에 배치 */
      let questionOrder = 1;
      for (const chapter of mergedArray) {
        try {
          const url = addBlank ? chapter.conceptBlankUrl : chapter.conceptImgUrl;
          const img = await loadImage(url);
          const imgWidth = img.naturalWidth;
          const imgHeight = img.naturalHeight;

          const imgurl = `${url}?r=` + Math.floor(Math.random() * 100000);
          const pdfImgWidth = 87;
          const pdfImgHeight = (pdfImgWidth * imgHeight) / imgWidth;

          if (posY + pdfImgHeight > 282) {
            if (posX < 20) {
              posX += 105;
              posY = textPosY + 10;
            } else {
              pdf.addPage();
              pageNum += 1;
              addPageNum(pdf, pageNum);
              addTextWithStyle(pdf, dateAndMakerText, 10, 15, "nanum", "normal", 9, theme.colors.gray70);
              pdf.line(5, 20, 205, 20);
              pdf.line(105, 20, 105, 282);
              textPosY = 20;
              posX = 9;
              posY = textPosY + 10;
            }
          }

          pdf.addImage(imgurl, "JPEG", posX, posY, pdfImgWidth, pdfImgHeight);

          if (lineUpFourDiv) posY = posY + pdfImgHeight + 10 < (posY + 282) / 2 ? (posY + 282) / 2 : 290;
          else posY += pdfImgHeight + 10;
        } catch (error) {
          console.error(error);
        }
        for (const [index, ques] of chapter.questions.entries()) {
          try {
            const img = await loadImage(ques.imageUrl); // imageURL을 imageUrl로 변경
            const imgWidth = img.naturalWidth;
            const imgHeight = img.naturalHeight;

            const imgurl = `${ques.imageUrl}?r=` + Math.floor(Math.random() * 100000);
            const pdfImgWidth = 75;
            const pdfImgHeight = (pdfImgWidth * imgHeight) / imgWidth;

            if (posY + pdfImgHeight > 282) {
              if (posX < 20) {
                posX += 105;
                posY = textPosY + 10;
              } else {
                pdf.addPage();
                pageNum += 1;
                addPageNum(pdf, pageNum);
                addTextWithStyle(pdf, dateAndMakerText, 10, 15, "nanum", "normal", 9, theme.colors.gray70);
                pdf.line(5, 20, 205, 20);
                pdf.line(105, 20, 105, 282);
                textPosY = 20;
                posX = 9;
                posY = textPosY + 10;
              }
            }

            const quesChapterText = `| ${ques.chapterDescription} |`;
            addTextWithStyle(pdf, quesChapterText, posX, posY, "nanum", "normal", 8, theme.colors.gray60);
            posY += 5;
            const indexText = `${String(questionOrder).padStart(2, "0")}`;
            addTextWithStyle(pdf, indexText, posX, posY + 5, "nanumExtra", "extraBold", "20", selectedColor);
            pdf.addImage(imgurl, "JPEG", posX + 11, posY, pdfImgWidth, pdfImgHeight);
            questionOrder += 1;
            if (lineUpFourDiv) posY = posY + pdfImgHeight + 10 < (posY + 282) / 2 ? (posY + 282) / 2 : 290;
            else posY += pdfImgHeight + 10;
          } catch (error) {
            console.error(error);
          }
        }
      }
    }
  }

  //window.open(pdf.output("bloburl"));

  return pdf.output("blob");
};

export default generatePapar;
