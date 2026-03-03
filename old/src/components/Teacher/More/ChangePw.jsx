import { useState } from "react";
import styled from "styled-components";
import changeTeacherPw from "../../../libs/apis/Teacher/MyPage/useChangeTPw";

const ChangePw = ({ setModalType }) => {
  const { submitPwChange } = changeTeacherPw();
  const [pw, setPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [newPwCheck, setNewPwCheck] = useState("");

  const handlePwSubmit = async () => {
    await submitPwChange(pw, newPw, setModalType);
  };

  const pwPattern = /^(?=.*[a-zA-Z])(?=.*\d)[A-Za-z\d]{8,16}$/;

  return (
    <MODAL.ModalOverlay>
      <MODAL.PasswordModal>
        <MODAL.ModalTitle>비밀번호 변경</MODAL.ModalTitle>
        <MODAL.PwLine>
          <MODAL.PwLabel>현재 비밀번호</MODAL.PwLabel>
          <MODAL.PwInput
            isRequired={true}
            type="password"
            placeholder="현재 비밀번호를 입력해주세요."
            value={pw}
            onChange={(e) => {
              setPw(e.target.value);
            }}
            maxLength="16"
          />
        </MODAL.PwLine>
        <MODAL.PwLine>
          <MODAL.PwLabel>새로운 비밀번호</MODAL.PwLabel>
          <MODAL.PwInput
            isRequired={true}
            type="password"
            placeholder="새로운 비밀번호를 입력해주세요."
            value={newPw}
            onChange={(e) => {
              setNewPw(e.target.value);
            }}
            maxLength="16"
          />
        </MODAL.PwLine>
        <MODAL.PwLine>
          <MODAL.PwLabel>비밀번호 확인</MODAL.PwLabel>
          <MODAL.PwInput
            isRequired={true}
            type="password"
            placeholder="다시 한 번 입력해주세요."
            value={newPwCheck}
            onChange={(e) => {
              setNewPwCheck(e.target.value);
            }}
            maxLength="16"
          />
        </MODAL.PwLine>
        <MODAL.PwTip>
          {newPw === "" || newPwCheck === "" || newPw === newPwCheck ? (
            ""
          ) : (
            <MODAL.TipLine>비밀번호가 일치하지 않습니다.</MODAL.TipLine>
          )}
          <MODAL.TipLine $isNoPro={newPw === "" || newPw.length > 7}>8자 이상 길이로 만들어주세요.</MODAL.TipLine>
          <MODAL.TipLine $isNoPro={newPw === "" || pwPattern.test(newPw)}>
            영문 대/소문자, 숫자를 조합해 만들어주세요.
          </MODAL.TipLine>
        </MODAL.PwTip>
        <MODAL.BtnContainer>
          <MODAL.CancelBtn
            onClick={() => {
              setModalType(0);
            }}
          >
            취소
          </MODAL.CancelBtn>
          <MODAL.ConfirmBtn disabled={newPw !== newPwCheck || !pwPattern.test(newPw)} onClick={handlePwSubmit}>
            저장하기
          </MODAL.ConfirmBtn>
        </MODAL.BtnContainer>
      </MODAL.PasswordModal>
    </MODAL.ModalOverlay>
  );
};

export default ChangePw;

const MODAL = {
  ModalOverlay: styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5); /* 50% 불투명도 설정 */
    display: flex;
    justify-content: center;
    align-items: center;
  `,
  PasswordModal: styled.div`
    background: white;
    border-radius: 0.5rem;
    box-shadow: 0 0 1rem rgba(0, 0, 0, 0.3);
    width: 47rem;
    height: 42rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1rem 2rem;
  `,
  ModalTitle: styled.div`
    width: 100%;
    height: 5rem;
    font-size: 2rem;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
  `,
  PwLine: styled.div`
    height: 6rem;
    display: flex;
    align-items: center;
  `,
  PwLabel: styled.div`
    width: 13rem;
    height: 5rem;
    display: flex;
    align-items: center;
    font-size: 1.5rem;
    font-weight: bold;
  `,
  PwInput: styled.input`
    width: 30rem;
    height: 4rem;
    border-radius: 0.6rem;
    border: 0.02rem solid ${({ theme }) => theme.colors.gray30};
    font-size: 1.5rem;
    font-weight: normal;
    padding: 1rem;
  `,
  PwTip: styled.div`
    height: 8rem;
    border-radius: 0.6rem;
    margin-top: 1.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: ${({ theme }) => theme.colors.gray05};
  `,
  TipLine: styled.div`
    color: ${({ $isNoPro, theme }) => ($isNoPro ? theme.colors.gray70 : theme.colors.warning)};
    font-size: 1.4rem;
    font-weight: ${({ $isNoPro, theme }) => ($isNoPro ? "normal" : "bold")};
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  `,
  BtnContainer: styled.div`
    width: 100%;
    height: 5rem;
    margin-top: 3rem;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  `,
  CancelBtn: styled.button`
    height: 4rem;
    width: 10rem;
    border-radius: 0.6rem;
    background-color: ${({ theme }) => theme.colors.gray10};
    font-size: 1.25rem;
    font-weight: bold;
  `,
  ConfirmBtn: styled.button`
    height: 4rem;
    width: 10rem;
    border-radius: 0.6rem;
    background-color: ${({ theme }) => theme.colors.mainColor};
    color: white;
    font-size: 1.25rem;
    font-weight: bold;
  `,
};
