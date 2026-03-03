import useApiClient from "../../../useApiClient";
import { useState, useEffect } from "react";

const useGetTeachers = () => {
  const apiClient = useApiClient();
  const [approved, setData] = useState([]);
  const [loadingTeacher, setLoading] = useState(true);

  const getTeachers = async () => {
    setLoading(true);
    await apiClient
      .get(`/admin/teachers`)
      .then((res) => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getTeachers(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { loadingTeacher, approved, getTeachers };
};

export default useGetTeachers;
