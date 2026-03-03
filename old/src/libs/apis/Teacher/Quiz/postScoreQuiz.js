import useApiClient from "../../../useApiClient";

const usePostScoreQuiz = () => {
  const apiClient = useApiClient();

  const scoreQuiz = async (answerId, score) => {
    apiClient
      .post(`/teacher/grading/paperTest`, {
        answerId: answerId,
        rightAnswer: score,
      })
      .then(() => {})
      .catch(() => {
        alert("채점 실패");
      });
  };

  return { scoreQuiz };
};

export default usePostScoreQuiz;
