import useApiClient from "../../../useApiClient";

const usePostPaperTest = () => {
  const apiClient = useApiClient();

  const postPaperTest = async (input, id) => {
    const clickedPaperTest = input && input.find((it) => it.id === id);

    if (clickedPaperTest && clickedPaperTest.answer) {
      const answer = clickedPaperTest.answer;

      await apiClient
        .post("/student/paper-test", {
          assignPaperTestId: id,
          answer: answer,
        })
        .then()
        .catch((err) => alert(err.response.data.message));
    } else {
      alert("답을 입력해주세요.");
    }
  };
  return { postPaperTest };
};

export default usePostPaperTest;
