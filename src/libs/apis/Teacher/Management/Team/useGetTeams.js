import useApiClient from "../../../useApiClient";
import { useState } from "react";

const useGetTeams = () => {
  const apiClient = useApiClient();
  const [receivedTeams, setData] = useState([]);

  const getTeams = async () => {
    await apiClient
      .get(`/teacher/team`)
      .then((res) => {
        const newArr = res.data.data
          .map(async (team) => {
            return { ...team };
          })
          .sort((a, b) => b.id - a.id);
        setData(newArr);
      })
      .catch((err) => console.error(err));
  };

  return { receivedTeams, getTeams };
};

export default useGetTeams;
