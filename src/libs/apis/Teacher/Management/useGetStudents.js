import useApiClient from "../../../useApiClient";
import { useState } from "react";

const useGetStudents = () => {
  const apiClient = useApiClient();
  const [receivedStudents, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getStudents = async () => {
    setIsLoading(true);
    await apiClient
      .get(`/teacher/students`)
      .then((res) => {
        const newArr = res.data.data;
        setData(newArr);
        setIsLoading(false);
      })
      .catch((err) => console.error(err));
  };

  return { isLoading, receivedStudents, getStudents };
};

export default useGetStudents;
