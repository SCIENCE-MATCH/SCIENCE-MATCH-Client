import React from "react";
import styled from "styled-components";

const CategorySelector = ({ activeMenu, setActiveMenu }) => {
  return (
    <React.Fragment>
      <CS.CategoryBtn onClick={() => setActiveMenu("normal")} $isSelected={activeMenu === "normal"}>
        단원·유형별
        <CS.UnderBar $isSelected={activeMenu === "normal"} />
      </CS.CategoryBtn>
      <CS.CategoryBtn onClick={() => setActiveMenu("textbook")} $isSelected={activeMenu === "textbook"}>
        시중교재
        <CS.UnderBar $isSelected={activeMenu === "textbook"} />
      </CS.CategoryBtn>
      <CS.CategoryBtn onClick={() => setActiveMenu("mock")} $isSelected={activeMenu === "mock"}>
        수능/모의고사
        <CS.UnderBar $isSelected={activeMenu === "mock"} />
      </CS.CategoryBtn>
    </React.Fragment>
  );
};

export default CategorySelector;

const CS = {
  CategoryBtn: styled.button`
    width: 13rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: ${({ $isSelected }) => ($isSelected ? 600 : 400)};
    //border: 0.1rem black solid;
    position: relative;
    color: ${({ $isSelected, theme }) => ($isSelected ? "black" : theme.colors.unselected)};
  `,
  UnderBar: styled.div`
    position: absolute;
    bottom: 0%;
    left: 50%;
    transform: translateX(-50%);
    width: ${({ $isSelected }) => ($isSelected ? "9rem" : "0rem")};
    height: 0.25rem;
    background-color: black;
  `,
};
