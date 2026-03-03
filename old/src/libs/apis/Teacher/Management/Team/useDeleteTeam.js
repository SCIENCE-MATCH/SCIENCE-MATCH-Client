import useApiClient from "../../../../useApiClient";

const useDeleteTeam = () => {
  const apiClient = useApiClient();

  const deleteTeam = async (teamId) => {
    await apiClient
      .delete(`/teacher/team/${teamId}`)
      .then(() => {
        return true;
      })
      .catch((err) => {
        console.error(err);
        return false;
      });
  };

  return { deleteTeam };
};

export default useDeleteTeam;
