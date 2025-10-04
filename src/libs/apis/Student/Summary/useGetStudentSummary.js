import { useEffect, useState } from "react";
import useApiClient from "../../../useApiClient";

const useGetStudentSummary = () => {
  const apiClient = useApiClient();
  const [data, setData] = useState({
    totalQuestions: 0,
    correctAnswers: 0,
    ungradedAnswers: 0,
    quesNumPerWeek: [0, 0, 0, 0],
    correctNumPerWeek: [0, 0, 0, 0],
    ungradedNumPerWeek: [0, 0, 0, 0],
    accuracyPerLevel: [0, 0, 0, 0, 0],
  });

  const fetchData = async () => {
    await apiClient
      .get("/student/summary")
      .then((res) => setData(res.data.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data };
};

export default useGetStudentSummary;
