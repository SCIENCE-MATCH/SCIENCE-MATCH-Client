import useApiClient from "../../../useApiClient";

const useDeleteAssignPaper = () => {
  const apiClient = useApiClient();

  const deleteAssignPaper = async (assignQuestionId) => {
    await apiClient
      .delete(`/teacher/assign-question-paper/${assignQuestionId}`)
      .then()
      .catch((err) => console.error(err));
  };

  return { deleteAssignPaper };
};

export default useDeleteAssignPaper;
