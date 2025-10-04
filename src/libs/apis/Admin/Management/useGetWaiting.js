import useApiClient from "../../../useApiClient";
import { useState, useEffect } from "react";

const useGetWaiting = () => {
  const apiClient = useApiClient();
  const [waitings, setData] = useState([]);
  const [loadingWaiting, setLoading] = useState(true);

  const getWaitng = async () => {
    setLoading(true);
    await apiClient
      .get(`/admin/teachers/waiting`)
      .then((res) => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getWaitng(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { loadingWaiting, waitings, getWaitng };
};

export default useGetWaiting;
