import useApiClient from "../../../../useApiClient";

const usePostRegisterTeam = () => {
  const apiClient = useApiClient();

  const postRegisterTeam = async (teamName, teacherName, selectedStudIds) => {
    return await apiClient
      .post(`/teacher/team`, {
        teamName: teamName,
        teacherName: teacherName,
        studentIds: selectedStudIds,
      })
      .then(() => {
        return true;
      })
      .catch(() => {
        return false;
      });
  };

  return { postRegisterTeam };
};

export default usePostRegisterTeam;
