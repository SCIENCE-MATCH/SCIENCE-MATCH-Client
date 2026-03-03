import useApiClient from "../../../useApiClient";
import { useState } from "react";

const useGetCompleteQuiz = () => {
  const apiClient = useApiClient();
  const [completeQuizs, setQuizs] = useState([]);
  const [loadingCompleteQuizs, setLoading] = useState(true);

  const getCompleteQuiz = async (quizs) => {
    setLoading(true);
    setQuizs([]); // 초기화
    const promises = quizs.map(async (quiz) => {
      if (quiz.assignStatus !== "COMPLETE") {
        return {
          ...quiz,
          answerId: null,
          submitAnswer: null,
          solution: null,
          rightAnswer: null,
          selected: false,
        };
      } else {
        return await apiClient
          .get(`/teacher/assign-paper-test/${quiz.id}/complete`)
          .then((res) => ({
            ...quiz,
            answerId: res.data.data.id,
            submitAnswer: res.data.data.submitAnswer,
            solution: res.data.data.solution,
            rightAnswer: res.data.data.rightAnswer,
            selected: false,
          }))
          .catch((err) => {
            console.error(err);
            throw err;
          });
      }
    });

    try {
      const results = await Promise.all(promises);
      setQuizs(results);
    } catch (error) {
      console.error("Failed to fetch quiz answers:", error);
      setQuizs(quizs); // 에러 발생 시 원본 리스트 반환
    }
    setLoading(false);
  };

  return { completeQuizs, loadingCompleteQuizs, getCompleteQuiz };
};

export default useGetCompleteQuiz;
