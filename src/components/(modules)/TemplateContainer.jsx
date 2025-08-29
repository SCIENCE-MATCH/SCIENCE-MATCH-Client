import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef } from "react";
import styled from "styled-components";

const TemplateContainer = ({ selectedColor, setSelectedColor, templateNum, setTemplateNum, width = 67 }) => {
  const colorList = ["#00E000", "#FF0064", "#AB00FF", "#FFAE00", "#0086FF"];
  // 색 리스트 변경시, ThirdStep의 기본값 변경해주기.

  const scrollContainerRef = useRef(null);
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;

    const onWheel = (event) => {
      event.preventDefault();
      scrollContainer.scrollLeft += event.deltaY;
    };

    scrollContainer.addEventListener("wheel", onWheel);

    return () => {
      scrollContainer.removeEventListener("wheel", onWheel);
    };
  }, []);
  return (
    <TC.TemplateContainer $width={width}>
      <TC.TemplateLabel>학습지 색상 및 디자인</TC.TemplateLabel>
      <TC.TemplateDescription>색상 선택</TC.TemplateDescription>
      <TC.ColorBtnContainer>
        {colorList.map((color, index) => (
          <TC.ColorSelectBtn
            key={index}
            $color={color}
            onClick={() => {
              setSelectedColor(color);
            }}
          >
            {selectedColor === color ? <FontAwesomeIcon icon={faCheck} /> : ""}
          </TC.ColorSelectBtn>
        ))}
        <TC.ColorSelectBtn />
      </TC.ColorBtnContainer>
      <TC.TemplateDescription>탬플릿 선택</TC.TemplateDescription>
      <TC.TemplatelateShowWindow ref={scrollContainerRef}>
        <TC.TemplatelatesContainer>
          {[1, 2, 3, 4, 5, 6].map((index) => (
            <TC.TemporaryImage key={index} $selected={templateNum === index} onClick={() => setTemplateNum(index)} />
          ))}
        </TC.TemplatelatesContainer>
      </TC.TemplatelateShowWindow>
    </TC.TemplateContainer>
  );
};

export default TemplateContainer;

const TC = {
  TemplateContainer: styled.div`
    height: auto;
    width: ${({ $width }) => $width ?? "67"}rem;
    border-radius: 2rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    padding-inline: 2.5rem;
    padding-top: 3.5rem;
    padding-bottom: 1.5rem;
  `,
  TemplateLabel: styled.div`
    height: 4rem;
    font-size: 1.8rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  `,
  TemplateDescription: styled.div`
    height: 3rem;
    color: ${({ theme }) => theme.colors.gray45};
    font-size: 1.25rem;
    font-weight: 600;
  `,
  TemplatelateShowWindow: styled.div`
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
  TemplatelatesContainer: styled.div`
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
  TemplatelateImage: styled.img`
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
