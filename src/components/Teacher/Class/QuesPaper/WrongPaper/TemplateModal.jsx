import styled from "styled-components";
import TemplateContainer from "../../../../(modules)/TemplateContainer";

const TemplateModal = ({ closeModal, selectedColor, setSelectedColor, templateNum, setTemplateNum }) => {
  return (
    <TM.ModalOverlay>
      <TM.Modal>
        <TM.TitleLine>
          <TM.Title>템플릿 선택</TM.Title>
        </TM.TitleLine>
        <TemplateContainer
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          templateNum={templateNum}
          setTemplateNum={setTemplateNum}
        />
        <TM.BtnLine>
          <TM.CloseBtn
            onClick={() => {
              closeModal();
            }}
          >
            선택 완료
          </TM.CloseBtn>
        </TM.BtnLine>
      </TM.Modal>
    </TM.ModalOverlay>
  );
};

export default TemplateModal;

const TM = {
  ModalOverlay: styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5); /* 50% 불투명도 설정 */
    display: flex;
    justify-content: center;
    z-index: 10;
    align-items: center;
  `,
  Modal: styled.div`
    background: white;
    border-radius: 2.5rem;
    box-shadow: 0 0 1rem rgba(0, 0, 0, 0.3);
    position: relative;
    width: 70rem;
    min-height: 20rem;
    display: flex;
    flex-direction: column;
    padding-inline: 1.5rem;
  `,
  /* 모달 내용 스타일 */
  TitleLine: styled.div`
    height: 5rem;
    width: 100%;
    padding-inline: 3rem;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  Title: styled.div`
    font-size: 2rem;
    font-weight: 700;
  `,
  BtnLine: styled.div`
    display: flex;
    align-items: center;
    justify-items: center;
    width: 100%;
    padding-inline: 3rem;
    padding-block: 1.5rem;
  `,
  CloseBtn: styled.button`
    width: 14rem;
    height: 4rem;
    border-radius: 0.6rem;
    font-size: 1.75rem;
    font-weight: 700;
    border: 0.1rem solid ${({ theme }) => theme.colors.unselected};
    margin-inline: auto;
  `,
};
