import useApiClient from "../../../useApiClient";

const useDeleteReport = () => {
  const apiClient = useApiClient();

  const deleteReport = async (id) => {
    await apiClient
      .delete(`/teacher/report`, {
        data: id,
      })
      .then()
      .catch((err) => console.error(err));
  };

  return { deleteReport };
};

export default useDeleteReport;
