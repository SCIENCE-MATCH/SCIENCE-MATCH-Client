import useApiClient from "../../../../useApiClient";
import { useState } from "react";

const useGetTeamMembers = () => {
  const apiClient = useApiClient();
  const [receivedTeamMembers, setData] = useState([]);

  const getTeamMembers = async (teamId) => {
    await apiClient
      .get(`/teacher/team/detail?groupId=${teamId}`)
      .then((res) => {
        const newArr = res.data.data.allStudents;
        setData(newArr);
      })
      .catch((err) => console.error(err));
  };

  return { receivedTeamMembers, getTeamMembers };
};

export default useGetTeamMembers;
