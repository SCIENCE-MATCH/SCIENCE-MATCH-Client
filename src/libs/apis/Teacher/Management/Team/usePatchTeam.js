import useApiClient from "../../../../useApiClient";

const usePatchTeam = () => {
  const apiClient = useApiClient();

  const patchTeam = async (teamId, teamName, teacherName, selectedStudIds) => {
    await apiClient
      .patch(`/teacher/team/update?groupId=${teamId}`, {
        teamName,
        teacherName,
        studentIds: selectedStudIds,
      })
      .then(() => {
        return true;
      })
      .catch((err) => {
        console.error(err);
        return false;
      });
  };

  return { patchTeam };
};

export default usePatchTeam;
