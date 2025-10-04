import useApiClient from "../../../useApiClient";

const useDeleteQuiz = () => {
  const apiClient = useApiClient();

  const deleteQuiz = async (id) => {
    await apiClient
      .post(`/admin/paper-test/delete`, [id])
      .then()
      .catch((err) => console.error(err));
  };

  return { deleteQuiz };
};

export default useDeleteQuiz;
