import useApiClient from "../../../useApiClient";

const useDeleteAssignQuiz = () => {
  const apiClient = useApiClient();

  const deleteAssignQuiz = async (paperTestId) => {
    await apiClient
      .delete(`/teacher/assign-paper-test/${paperTestId}`)
      .then()
      .catch((err) => console.error(err));
  };

  return { deleteAssignQuiz };
};

export default useDeleteAssignQuiz;
