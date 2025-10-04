import { useEffect, useState } from "react";
import styled from "styled-components";
import useGetTeacherInfo from "../../../libs/apis/Teacher/MyPage/useGetMyPage";
import useLogOut from "../../../libs/apis/Teacher/MyPage/useLogOut";
import ChangePw from "./ChangePw";
import ChangeLogo from "./ChangeLogo";

const MyPage = () => {
  const { logOut } = useLogOut();
  const { data, getInfo } = useGetTeacherInfo();

  const [modalType, setModalType] = useState(0);

  const [imgWidth, setImgWidth] = useState(0);
  const [imgHeight, setImgHeight] = useState(0);

  const [newLogoImg, setNewLogoImg] = useState("");

  const loadImage = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = url;
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    });
  };
  useEffect(() => {
    if (data && data.logoUrl) {
      (async () => {
        try {
          const img = await loadImage(data.logoUrl);
          let tempWidth = img.naturalWidth;
          let tempHeight = img.naturalHeight;
          if (tempWidth * 3 > tempHeight * 8) {
            setImgHeight((tempHeight * 40) / tempWidth);
            setImgWidth(40);
          } else {
            setImgWidth((tempWidth * 15) / tempHeight);
            setImgHeight(15);
          }
        } catch (error) {}
      })();
    }
  }, [data]);
  const renderModal = () => {
    switch (modalType) {
      case 0:
        return null;
      case 1:
        return <ChangePw setModalType={setModalType} />;
      case 2:
        return (
          <ChangeLogo
            setModalType={setModalType}
            getInfo={getInfo}
            newLogoImg={newLogoImg}
            setNewLogoImg={setNewLogoImg}
          />
        );
      default:
        return null;
    }
  };

  if (!data) {
    return <div>Loading...</div>;
  }
  return (
    <MP.Wrapper>
      <MP.MyPageSection>
        <MP.Label style={{ fontSize: `2rem`, marginLeft: `3rem`, marginRight: `auto` }}>내 정보</MP.Label>
        <MP.InfoContainer>
          <MP.PersonalInfo>
            <MP.PropLine>
              <MP.Label>이메일</MP.Label>
              <MP.DataSlot>{data.email}</MP.DataSlot>
            </MP.PropLine>
            <MP.PropLine>
              <MP.Label>비밀번호</MP.Label>
              <MP.InsideLongBtn onClick={() => setModalType(1)}>비밀번호 변경</MP.InsideLongBtn>
            </MP.PropLine>
            <MP.PropLine>
              <MP.Label>원장선생님 이름</MP.Label>
              <MP.DataSlot>{data.name}</MP.DataSlot>
            </MP.PropLine>
            <MP.PropLine>
              <MP.Label>연락처</MP.Label>
              <MP.DataSlot>
                {data.phoneNum.slice(0, 3) + " - " + data.phoneNum.slice(3, 7) + " - " + data.phoneNum.slice(7)}
              </MP.DataSlot>
            </MP.PropLine>
          </MP.PersonalInfo>
          <MP.AcademyInfo>
            <MP.PropLine>
              <MP.Label>교육기관 이름</MP.Label>
              <MP.DataSlot>{data.academyName}</MP.DataSlot>
            </MP.PropLine>
            <MP.PropLine>
              <MP.LabelForLogo>로고</MP.LabelForLogo>
              <MP.LogoBox>
                {data.logoUrl ? (
                  <MP.LogoImg src={data.logoUrl} $minHeight={imgHeight} $minWidth={imgWidth} />
                ) : (
                  <MODAL.NoImgMsg>선택된 이미지가 없습니다.</MODAL.NoImgMsg>
                )}
              </MP.LogoBox>
            </MP.PropLine>
            <MP.PropLine>
              <MP.LabelForLogo />
              <MP.InsideLongBtn
                onClick={() => {
                  setNewLogoImg(data.logoUrl);
                  setModalType(2);
                }}
              >
                로고 변경
              </MP.InsideLongBtn>
            </MP.PropLine>
          </MP.AcademyInfo>
        </MP.InfoContainer>
        <MP.BtnLine>
          <MP.OutsideShortBtn onClick={async () => logOut()}>로그아웃</MP.OutsideShortBtn>
        </MP.BtnLine>
      </MP.MyPageSection>
      {renderModal()}
    </MP.Wrapper>
  );
};

export default MyPage;

const MP = {
  Wrapper: styled.div`
    background-color: ${({ theme }) => theme.colors.brightGray};
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: auto; /*standard: 1400*/
    height: 80rem;
    margin-top: 7rem;
  `,
  MyPageSection: styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-items: center;
    background-color: white;
    width: 135rem;
    height: 80rem;
    padding-top: 2rem;
    border-radius: 1rem;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
  `,
  InfoContainer: styled.div`
    display: flex;
    flex-direction: row;
    padding: 1.5rem;
  `,
  PersonalInfo: styled.div`
    display: flex;
    flex-direction: column;
    width: 65rem;
    height: 30rem;
    border-radius: 2rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    margin-right: 1.5rem;
    padding: 2rem;
  `,
  PropLine: styled.div`
    height: auto;
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 1rem;
  `,
  Label: styled.div`
    display: flex;
    align-items: center;
    width: 15rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: 600;
  `,
  DataSlot: styled.div`
    display: flex;
    align-items: center;
    width: 30rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: normal;
  `,
  Detail: styled.div`
    width: 30rem;
    height: 2rem;
    font-size: 1.6rem;
    font-weight: normal;
    color: ${({ theme }) => theme.colors.gray40};
  `,
  AcademyInfo: styled.div`
    display: flex;
    flex-direction: column;
    width: 65rem;
    height: 30rem;
    border-radius: 2rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    padding: 2rem;
  `,
  LabelForLogo: styled.div`
    display: flex;
    align-items: center;
    width: 10rem;
    height: 5rem;
    font-size: 1.6rem;
    font-weight: bold;
  `,
  LogoBox: styled.div`
    width: 40rem;
    height: 15rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.8rem;
    //border: 0.1rem solid ${({ theme }) => theme.colors.gray20};
    margin-right: 0rem;
    overflow: hidden;
  `,
  LogoImg: styled.img`
    width: ${({ $minWidth }) => `${$minWidth}rem`};
    height: ${({ $minHeight }) => `${$minHeight}rem`};
    max-width: 40rem;
    max-height: 15rem;
  `,
  BtnLine: styled.div`
    width: 100%;
    padding-inline: 2rem;
    display: flex;
    justify-content: space-between;
  `,
  InsideLongBtn: styled.button`
    text-align: center;
    width: 14rem;
    padding: 1.2rem 1.6rem;
    border-radius: 0.8rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    border: 0.01rem solid ${({ theme }) => theme.colors.gray15};
    font-size: 1.5rem;
    font-weight: normal;
  `,
  OutsideShortBtn: styled.button`
    width: 12rem;
    height: 4rem;
    border-radius: 0.5rem;
    background-color: ${({ theme }) => theme.colors.gray05};
    border: 0.01rem solid ${({ theme }) => theme.colors.gray15};
    font-size: 1.5rem;
    font-weight: normal;
  `,
};

const MODAL = {
  NoImgMsg: styled.div`
    width: 38rem;
    height: 13rem;
    border-radius: 0.6rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    font-weight: 600;
    background: ${({ theme }) => theme.colors.gray05};
    color: ${({ theme }) => theme.colors.gray60};
  `,
};
