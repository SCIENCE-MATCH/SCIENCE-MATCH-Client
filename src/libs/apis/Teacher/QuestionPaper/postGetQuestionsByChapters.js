import useApiClient from "../../../useApiClient";
import { useState } from "react";

const usePostGetQuestionsPerChapter = () => {
  const apiClient = useApiClient();
  const [questionsPerChapter, setQuestions] = useState([]);

  const getQuestionsPerChapter = async (sortedChapters, quesNumPerChapter, quesTypes, mockExam) => {
    const newChapterIds = sortedChapters.map((chap) => `chapterIds=${chap.id}`).join("&");
    const categories = quesTypes.map((cate) => `category=${cate}`).join("&");
    const url =
      `https://www.science-match.p-e.kr/teacher/questions/normalbychapter` +
      `?${newChapterIds}` +
      `&quesNumPerChapter=${quesNumPerChapter}` +
      `&level=MEDIUM` +
      `&${categories}` +
      `&mockExam=${mockExam}`;

    try {
      const res = await apiClient.post(url, {});
      const newArr = res.data.data.sort((a, b) => a.chapterId - b.chapterId);
      console.log(newArr);
      setQuestions(newArr);
      return newArr;
    } catch (err) {
      console.error(err);
      return []; // 실패 시에도 기본값 반환하는 게 좋음
    }
  };

  return { questionsPerChapter, getQuestionsPerChapter };
};

export default usePostGetQuestionsPerChapter;
