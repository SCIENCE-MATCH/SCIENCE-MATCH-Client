import useApiClient from "../../../useApiClient";
import { useEffect, useState } from "react";

const useGetReports = () => {
  const apiClient = useApiClient();
  const [receivedReports, setData] = useState(null);

  const getReports = async () => {
    await apiClient
      .get(`/teacher/report`)
      .then((res) => {
        const newArr = res.data.data
          .map((report) => ({ ...report, selected: false }))
          .sort((a, b) => b.createdAt - a.createdAt);
        setData(newArr);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getReports(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { receivedReports, getReports };
};

export default useGetReports;
