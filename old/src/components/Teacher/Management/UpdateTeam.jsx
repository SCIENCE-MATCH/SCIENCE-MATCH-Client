import { useState, useEffect } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretDown,
  faCaretRight,
  faCircleExclamation,
  faCircleMinus,
  faCirclePlus,
  faSearch,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import useGetStudents from "../../../libs/apis/Teacher/Management/useGetStudents";
import useGetTeamMembers from "../../../libs/apis/Teacher/Management/Team/useGetTeamMembers";
import usePatchTeam from "../../../libs/apis/Teacher/Management/Team/usePatchTeam";

const gradeArr = ["초1", "초2", "초3", "초4", "초5", "초6", "중1", "중2", "중3", "고1", "고2", "고3"];

const UpdateTeam = ({ closeModal, thisTeam }) => {
  const { receivedStudents, getStudents } = useGetStudents();
  const { receivedTeamMembers, getTeamMembers } = useGetTeamMembers();
  const { patchTeam } = usePatchTeam();

  const [teamName, setTeamName] = useState(thisTeam.name);
  const [teacherName, setTeacherName] = useState(thisTeam.teacherName);
  const [nameSearchKey, setNameSearchKey] = useState("");

  const [students, setStudents] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [expandedGrades, setExpandedGrades] = useState(new Set()); // 좌/우 독립 확장 상태

  // 학생 불러오기
  useEffect(() => {
    getStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const filtered = receivedStudents.filter((s) => !s.deleted).sort((a, b) => a.name.localeCompare(b.name));
    setStudents(filtered);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [receivedStudents]);

  // 팀 멤버 불러오기
  useEffect(() => {
    if (receivedStudents.length > 0) getTeamMembers(thisTeam.teamId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [receivedStudents]);

  useEffect(() => {
    setSelectedIds(receivedTeamMembers.map((s) => s.id));
  }, [receivedTeamMembers]);

  // 학년별 그룹핑
  const groupByGrade = (list) =>
    list.reduce((acc, s) => {
      (acc[s.grade] ||= []).push(s);
      return acc;
    }, {});

  // 검색 반영
  const available = students.filter(
    (s) => !selectedIds.includes(s.id) && (nameSearchKey === "" || s.name.includes(nameSearchKey))
  );
  const selected = students.filter((s) => selectedIds.includes(s.id));

  const availableByGrade = groupByGrade(available);
  const selectedByGrade = groupByGrade(selected);

  // 학생 추가/제거
  const addStudent = (id) => setSelectedIds((prev) => [...prev, id]);
  const removeStudent = (id) => setSelectedIds((prev) => prev.filter((sid) => sid !== id));

  // 학년 토글 (좌/우 구분)
  const toggleGrade = (side, grade) => {
    const key = `${side}-${grade}`;
    setExpandedGrades((prev) => {
      const copy = new Set(prev);
      copy.has(key) ? copy.delete(key) : copy.add(key);
      return copy;
    });
  };

  return (
    <CTEAM.ModalOverlay>
      <CTEAM.Modal>
        <CTEAM.TitleLine>
          <CTEAM.Title>반 상세 정보</CTEAM.Title>
        </CTEAM.TitleLine>

        {/* 반 이름 */}
        <CTEAM.ContentLine>
          <CTEAM.InputLabel>반 이름</CTEAM.InputLabel>
          <CTEAM.InputBox
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="반 이름을 입력하세요"
            $isEmpty={teamName === ""}
          />
          {teamName === "" && (
            <CTEAM.InputWarning>
              <FontAwesomeIcon icon={faCircleExclamation} style={{ marginRight: `0.5rem` }} />
              필수 항목입니다.
            </CTEAM.InputWarning>
          )}
        </CTEAM.ContentLine>

        {/* 선생님 이름 */}
        <CTEAM.ContentLine>
          <CTEAM.InputLabel>선생님 이름</CTEAM.InputLabel>
          <CTEAM.InputBox
            value={teacherName}
            onChange={(e) => setTeacherName(e.target.value)}
            placeholder="선생님 이름을 입력하세요"
            $isEmpty={teacherName === ""}
          />
          {teacherName === "" && (
            <CTEAM.InputWarning>
              <FontAwesomeIcon icon={faCircleExclamation} style={{ marginRight: `0.5rem` }} />
              필수 항목입니다.
            </CTEAM.InputWarning>
          )}
        </CTEAM.ContentLine>

        {/* 학생 선택 */}
        <CTEAM.InputLabel>반 학생</CTEAM.InputLabel>
        <STUDENT.Wrapper>
          {/* 왼쪽 리스트 */}
          <STUDENT.WholeListSection>
            <STUDENT.SearchBox>
              <STUDENT.SearchIcon>
                <FontAwesomeIcon icon={faSearch} />
              </STUDENT.SearchIcon>
              <STUDENT.SearchInput
                value={nameSearchKey}
                onChange={(e) => setNameSearchKey(e.target.value)}
                placeholder="학생 이름 검색"
              />
              <STUDENT.XBtn onClick={() => setNameSearchKey("")}>
                <FontAwesomeIcon icon={faXmark} />
              </STUDENT.XBtn>
            </STUDENT.SearchBox>

            <STUDENT.WholeList>
              {gradeArr.map((grade) => {
                const studs = availableByGrade[grade] || [];
                if (studs.length === 0) return null;
                const key = `left-${grade}`;
                return (
                  <STUDENT.GradeContainer key={grade}>
                    <STUDENT.GradeLine onClick={() => toggleGrade("left", grade)}>
                      <STUDENT.ExtendBtn>
                        <FontAwesomeIcon icon={expandedGrades.has(key) ? faCaretDown : faCaretRight} />
                      </STUDENT.ExtendBtn>
                      <STUDENT.GradeLabel>{grade}</STUDENT.GradeLabel>
                      <STUDENT.NumberLabel>{studs.length}명</STUDENT.NumberLabel>
                    </STUDENT.GradeLine>
                    {expandedGrades.has(key) &&
                      studs.map((s) => (
                        <STUDENT.StudentLine key={s.id}>
                          <STUDENT.GradeLabel>{s.name}</STUDENT.GradeLabel>
                          <STUDENT.PlusBtn onClick={() => addStudent(s.id)}>
                            <FontAwesomeIcon icon={faCirclePlus} />
                          </STUDENT.PlusBtn>
                        </STUDENT.StudentLine>
                      ))}
                  </STUDENT.GradeContainer>
                );
              })}
            </STUDENT.WholeList>
          </STUDENT.WholeListSection>

          {/* 오른쪽 리스트 */}
          <STUDENT.SelectedListSection>
            <STUDENT.LabelLine>
              <STUDENT.GradeLabel>선택된 학생</STUDENT.GradeLabel>
              <STUDENT.NumberLabel>{selectedIds.length}명</STUDENT.NumberLabel>
            </STUDENT.LabelLine>

            <STUDENT.SelectedList>
              {selectedIds.length === 0 ? (
                <STUDENT.EmptyNotice>
                  <STUDENT.NumberLabel>왼쪽 목록에서</STUDENT.NumberLabel>
                  <div style={{ height: `0.5rem` }} />
                  <STUDENT.NumberLabel>
                    <FontAwesomeIcon icon={faCirclePlus} />를 눌러 선택하세요.
                  </STUDENT.NumberLabel>
                </STUDENT.EmptyNotice>
              ) : (
                gradeArr.map((grade) => {
                  const studs = selectedByGrade[grade] || [];
                  if (studs.length === 0) return null;
                  const key = `right-${grade}`;
                  return (
                    <STUDENT.GradeContainer key={grade}>
                      <STUDENT.GradeLine onClick={() => toggleGrade("right", grade)}>
                        <STUDENT.ExtendBtn>
                          <FontAwesomeIcon icon={expandedGrades.has(key) ? faCaretDown : faCaretRight} />
                        </STUDENT.ExtendBtn>
                        <STUDENT.GradeLabel>{grade}</STUDENT.GradeLabel>
                        <STUDENT.NumberLabel>{studs.length}명</STUDENT.NumberLabel>
                      </STUDENT.GradeLine>
                      {expandedGrades.has(key) &&
                        studs.map((s) => (
                          <STUDENT.StudentLine key={s.id}>
                            <STUDENT.GradeLabel>{s.name}</STUDENT.GradeLabel>
                            <STUDENT.MinusBtn onClick={() => removeStudent(s.id)}>
                              <FontAwesomeIcon icon={faCircleMinus} />
                            </STUDENT.MinusBtn>
                          </STUDENT.StudentLine>
                        ))}
                    </STUDENT.GradeContainer>
                  );
                })
              )}
            </STUDENT.SelectedList>
          </STUDENT.SelectedListSection>
        </STUDENT.Wrapper>

        {/* 버튼 */}
        <CTEAM.BtnLine>
          <CTEAM.CloseBtn onClick={closeModal}>닫기</CTEAM.CloseBtn>
          <CTEAM.SubmitBtn
            onClick={async () => {
              await patchTeam(thisTeam.teamId, teamName, teacherName, selectedIds);
              closeModal();
            }}
            disabled={teamName === "" || teacherName === ""}
          >
            저장하기
          </CTEAM.SubmitBtn>
        </CTEAM.BtnLine>
      </CTEAM.Modal>
    </CTEAM.ModalOverlay>
  );
};

export default UpdateTeam;

const CTEAM = {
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
  Modal: styled.div`
    background: white;
    border-radius: 5px;
    box-shadow: 0 0 1rem rgba(0, 0, 0, 0.3);
    position: relative;
    width: 69rem;
    height: 78.5rem;
    display: flex;
    flex-direction: column;
  `,

  /* 모달 내용 스타일 */
  TitleLine: styled.div`
    height: 7rem;
    width: 100%;
    padding-inline: 3rem;
    display: flex;
    align-items: center;
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.gray30};
    margin-bottom: 1rem;
  `,
  Title: styled.div`
    font-size: 1.8rem;
    font-weight: 700;
  `,
  ContentLine: styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    height: 6rem;
  `,
  ContentBox: styled.div`
    display: flex;
    flex-direction: column;
    margin-right: 2rem;
  `,
  InputLabel: styled.div`
    height: 6rem;
    width: 10rem;
    font-size: 1.6rem;
    font-weight: 700;
    margin-left: 3rem;
    margin-right: 2rem;
    display: flex;
    align-items: center;
  `,
  InputBox: styled.input`
    width: 22.5rem;
    height: 4rem;
    border-radius: 0.6rem;
    padding-left: 1rem;
    font-size: 1.5rem;
    font-weight: 500;
    border: 0.1rem solid ${({ $isEmpty, theme }) => ($isEmpty ? theme.colors.warning : theme.colors.unselected)};
  `,
  InputWarning: styled.div`
    color: ${({ theme }) => theme.colors.warning};
    font-size: 1.3rem;
    font-weight: 500;
    margin-left: 1rem;
  `,

  BtnLine: styled.div`
    display: flex;
    align-items: center;
    justify-items: center;
    width: 100%;
    margin-top: auto;
    padding-inline: 3rem;
    padding-block: 1.5rem;
    border-top: 0.1rem solid ${({ theme }) => theme.colors.gray30};
  `,

  CloseBtn: styled.button`
    width: 10rem;
    height: 4rem;
    border-radius: 0.6rem;
    font-size: 1.6rem;
    font-weight: 700;
    border: 0.1rem solid ${({ theme }) => theme.colors.unselected};
  `,
  SubmitBtn: styled.button`
    margin-left: 1rem;
    width: 13rem;
    height: 4rem;
    border-radius: 0.6rem;
    font-size: 1.6rem;
    font-weight: 700;
    background-color: ${({ theme }) => theme.colors.mainColor};
    color: white;
    margin-left: auto;
  `,
};

const STUDENT = {
  Wrapper: styled.div`
    display: flex;
    flex-direction: row;
    padding-inline: 3rem;
    width: 69rem;
    height: 50rem;
  `,
  WholeListSection: styled.div`
    width: 30.1rem;
    height: 45rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  `,
  SearchBox: styled.div`
    width: 30rem;
    height: 4rem;
    border-radius: 0.6rem;
    display: flex;
    flex-direction: row;
    font-size: 1.5rem;
    font-weight: 500;
    border: 0.1rem solid ${({ theme }) => theme.colors.unselected};
    overflow: hidden;
    margin-bottom: 1rem;
  `,
  SearchIcon: styled.div`
    width: 3.5rem;
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-top: -0.1rem;
    color: ${({ theme }) => theme.colors.unselected};
  `,
  SearchInput: styled.input`
    width: 23rem;
    height: 4rem;
    margin-top: -0.1rem;
    font-size: 1.5rem;
    font-weight: 500;
    border: none;
    outline: none;
  `,
  XBtn: styled.button`
    width: 3.5rem;
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    margin-top: -0.1rem;
    color: ${({ theme }) => theme.colors.unselected};
  `,

  WholeList: styled.div`
    width: 30rem;
    height: 40rem;
    overflow-y: hidden;
    overflow-x: hidden;
    border-radius: 0.6rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.gray40};
    display: flex;
    flex-direction: column;
    &:hover {
      overflow-y: overlay; /* 마우스를 올릴 때 수직 스크롤바 표시 */
    }
    &::-webkit-scrollbar {
      width: 1rem;
    }
    &::-webkit-scrollbar-track {
      background: ${({ theme }) => theme.colors.gray05}; /* 스크롤 트랙을 투명하게 */
    }
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected}; /* 핸들의 배경 색상 */
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor}; /* 호버 시 핸들의 배경 색상 */
    }
  `,

  GradeContainer: styled.div`
    display: flex;
    flex-direction: column;
  `,
  GradeLine: styled.div`
    height: 5rem;
    width: 30rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    background-color: ${({ theme }) => theme.colors.gray05};
    border-bottom: 0.05rem solid ${({ theme }) => theme.colors.gray20};
  `,
  ExtendBtn: styled.button`
    height: 5rem;
    width: 4rem;

    font-size: 2rem;
    &:hover {
      color: ${({ theme }) => theme.colors.mainColor};
    }
  `,
  GradeLabel: styled.div`
    font-size: 1.6rem;
    font-weight: 700;
    margin-left: 0.5rem;
  `,
  NumberLabel: styled.div`
    font-size: 1.5rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.gray60};
    margin-inline: 1rem;
  `,
  PlusBtn: styled.button`
    color: ${({ theme }) => theme.colors.gray50};
    font-size: 2rem;
    font-weight: 500;
    margin-left: auto;
    margin-right: 2rem;
    &:hover {
      color: ${({ theme }) => theme.colors.mainColor};
    }
  `,
  MinusBtn: styled.button`
    color: ${({ theme }) => theme.colors.gray50};
    font-size: 2rem;
    font-weight: 500;
    margin-left: auto;
    margin-right: 2rem;
    &:hover {
      color: ${({ theme }) => theme.colors.warning};
    }
  `,
  StudentLine: styled.div`
    height: 5rem;
    width: 30rem;
    display: flex;
    flex-direction: row;
    align-items: center;
    border-bottom: 0.05rem solid ${({ theme }) => theme.colors.gray05};
    padding-left: 2.5rem;
  `,

  SelectedListSection: styled.div`
    margin-left: 3rem;
    width: 30.1rem;
    height: 45rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: hidden;
    border-radius: 0.6rem;
    border: 0.1rem solid ${({ theme }) => theme.colors.gray40};
  `,
  LabelLine: styled.div`
    width: 100%;
    height: 5rem;
    border-bottom: 0.1rem solid ${({ theme }) => theme.colors.gray40};
    display: flex;
    flex-direction: row;
    align-items: center;
    padding-left: 2rem;
  `,

  SelectedList: styled.div`
    width: 30rem;
    height: 40rem;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    &:hover {
      overflow-y: overlay; /* 마우스를 올릴 때 수직 스크롤바 표시 */
    }
    &::-webkit-scrollbar {
      width: 1rem;
    }
    &::-webkit-scrollbar-track {
      background: ${({ theme }) => theme.colors.gray05}; /* 스크롤 트랙을 투명하게 */
    }
    &::-webkit-scrollbar-thumb {
      background: ${({ theme }) => theme.colors.unselected}; /* 핸들의 배경 색상 */
    }
    &::-webkit-scrollbar-thumb:hover {
      background: ${({ theme }) => theme.colors.mainColor}; /* 호버 시 핸들의 배경 색상 */
    }
  `,
  EmptyNotice: styled.div`
    font-size: 1.5rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.gray60};
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-left: 0rem;
  `,
};
