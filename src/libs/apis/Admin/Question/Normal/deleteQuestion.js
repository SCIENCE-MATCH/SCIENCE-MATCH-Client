import useApiClient from "../../../../useApiClient";

const useDeleteQuestion = () => {
  const apiClient = useApiClient();

  const deleteQuestion = async (id) => {
    await apiClient
      .delete(`/admin/question?questionId=${id}`)
      .then()
      .catch((err) => console.error(err));
  };

  return { deleteQuestion };
};

export default useDeleteQuestion;
