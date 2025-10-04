import styled, { css } from "styled-components";
import { HEADER_DATA } from "../../pages/Student";
import React from "react";
import { faFileLines, faPenToSquare, faUser } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTableColumns } from "@fortawesome/free-solid-svg-icons";

const StudentHeader = ({ clickedList, handleClickList }) => {
  const lastData = HEADER_DATA.length - 1;

  const icons = [faTableColumns, faFileLines, faPenToSquare, faUser];

  return (
    <React.Fragment>
      {/* PC Header */}
      <St.PCHeaderWrapper>
        <St.Title>
          Science
          <St.ColoredTitle>Match</St.ColoredTitle>
        </St.Title>

        <St.NavBar>
          {HEADER_DATA.slice(0, lastData).map((it) => (
            <St.List key={it} $isClickedList={it === clickedList} onClick={() => handleClickList(it)}>
              {it}
            </St.List>
          ))}
        </St.NavBar>

        <St.InfoBtnWrapper>
          <St.InfoBtn
            type="button"
            $isClickedList={HEADER_DATA[lastData] === clickedList}
            onClick={() => handleClickList(HEADER_DATA[lastData])}
          >
            {HEADER_DATA[lastData]}
          </St.InfoBtn>
        </St.InfoBtnWrapper>
      </St.PCHeaderWrapper>

      {/* Mobile Bottom Nav */}
      <St.MobileNavBar>
        {HEADER_DATA.map((it, idx) => (
          <St.BottomNavItem key={it} $isClicked={it === clickedList} onClick={() => handleClickList(it)}>
            <FontAwesomeIcon icon={icons[idx]} />
            {it}
          </St.BottomNavItem>
        ))}
      </St.MobileNavBar>
    </React.Fragment>
  );
};

export default StudentHeader;

const St = {
  /*** PC Header ***/
  PCHeaderWrapper: styled.header`
    position: absolute;
    width: 100%;
    display: grid;
    align-items: center;
    grid-template-columns: 1fr 1fr 1fr;
    height: 5rem;
    background-color: ${({ theme }) => theme.colors.headerBg};
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
    z-index: 10;

    @media only screen and (max-width: 900px) {
      display: none; /* 모바일에서는 숨김 */
    }
  `,

  /*** Mobile Header ***/
  MobileHeaderWrapper: styled.header`
    display: none;

    @media only screen and (max-width: 900px) {
      display: flex;
      align-items: center;
      height: 100rem;
      padding-left: 1.6rem;
      background-color: ${({ theme }) => theme.colors.headerBg};
      box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
      z-index: 10;
    }
  `,

  Title: styled.p`
    display: flex;
    flex-direction: row;
    align-items: center;
    font-weight: 600;
    font-size: 3rem;
    margin-left: 2rem;
  `,

  ColoredTitle: styled.span`
    color: ${({ theme }) => theme.colors.mainColor};
    font-weight: 600;
    font-size: 3rem;
    display: flex;
    flex-direction: row;
    align-items: center;
  `,

  NavBar: styled.nav`
    display: flex;
    justify-content: center;
    gap: 6rem;
  `,

  List: styled.li`
    list-style: none;
    color: ${({ theme, $isClickedList }) => ($isClickedList ? theme.colors.mainColor : theme.colors.headerLi)};
    font-weight: 700;
    font-size: 2rem;
    cursor: pointer;
    width: 8rem;
  `,

  InfoBtnWrapper: styled.div`
    text-align: right;
    margin-right: 2.6rem;
  `,

  InfoBtn: styled.button`
    padding: 0.7rem 2rem;
    border-radius: 3rem;
    ${({ $isClickedList, theme }) =>
      $isClickedList
        ? css`
            border: 0.05rem solid ${theme.colors.headerPoint};
            color: ${theme.colors.headerPoint};
          `
        : css`
            border: 0.05rem solid #000000;
            color: ${theme.colors.infoBtn};
          `};
    font-weight: 700;
    font-size: 1.6rem;
  `,

  /*** Mobile Bottom Nav ***/
  MobileNavBar: styled.nav`
    display: none;

    @media only screen and (max-width: 900px) {
      display: flex;
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 7rem;
      justify-content: space-around;
      padding-inline: 1rem;
      align-items: center;
      background-color: ${({ theme }) => theme.colors.headerBg};
      box-shadow: 0 -0.5rem 1rem rgba(0, 0, 0, 0.1);
      z-index: 10;
    }
  `,
  BottomNavItem: styled.button`
    display: flex;
    flex-direction: column;
    align-items: center;
    border: none;
    background: none;
    font-size: 1.6rem;
    font-weight: ${({ $isClicked }) => ($isClicked ? 700 : 400)};
    color: ${({ theme, $isClicked }) => ($isClicked ? theme.colors.mainColor : theme.colors.headerLi)};
    cursor: pointer;
    gap: 0.25rem;
  `,
};
