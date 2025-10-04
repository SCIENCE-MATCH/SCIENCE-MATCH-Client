import useApiClient from "../../../useApiClient";
import { useState } from "react";

const useGetQuizOfOne = () => {
  const apiClient = useApiClient();
  const [originalQuizs, setQuizs] = useState([]);
  const [loadingQuizs, setLoadingQuizs] = useState(true);

  const getQuizsOfOne = async (studentId) => {
    setLoadingQuizs(true);
    setQuizs([]); // 초기화
    apiClient
      .get(`/teacher/assign-paper-test/${studentId}`)
      .then((res) => {
        const tempQuizs = res.data.data;
        tempQuizs.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
        setQuizs(tempQuizs);
        setLoadingQuizs(false);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return { originalQuizs, loadingQuizs, getQuizsOfOne };
};

export default useGetQuizOfOne;
